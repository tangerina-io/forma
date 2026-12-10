/*
 * Reads a component's properties from its own source: the `Props` type and the doc comment over each member, the
 * defaults from the destructure of `Astro.props`, and the slots of its markup. The Components API Reference is written
 * from them and the documentation pages never restate them, so a properties list cannot drift from the component. It
 * reads the files from the folder it runs in, the repository's root.
 */
import ts from "typescript";

/** One property of a component, as its properties list shows it. */
export interface PropDoc {
  /** The property's name. */
  name: string;
  /** The property's type, with literal unions written out. */
  type: string;
  /** The doc comment over the property, on one line, with `code` in backticks. */
  description: string;
  /** The default the destructure gives it, as written. */
  defaultValue?: string;
  /**
   * The properties a default is worked out from, in place of `defaultValue`, such as Heading's `variant`, which takes
   * `tag`'s value. `same` when it is that one property's value as it is.
   */
  defaultFrom?: { props: string[]; same: boolean };
  /** Set in every form of the properties. */
  required: boolean;
  /**
   * When some forms of the properties leave it out, the property that tells which: its values that take it, such as Card's
   * `icon` with `variant` `default` or `compact`, or the values that do not (`except`) when those are fewer. No values
   * when the two properties come together, as Logo's `href` and `label` do.
   */
  only?: { prop: string; values: string[]; except: boolean };
  /** The smallest value, from an `@min` tag. */
  min?: string;
  /** The largest value, from an `@max` tag. */
  max?: string;
  /** A whole number, from an `@int` tag. */
  integer: boolean;
}

/** What a component takes. */
export interface ComponentDoc {
  /** Its properties in the order of its destructure. */
  props: PropDoc[];
  /** The elements whose other attributes it passes on through `...rest`, such as `button`. Empty when it passes none. */
  attributes: string[];
  /** Its named slots, and `default` when it has an unnamed one. */
  slots: string[];
}

const root = ts.sys.getCurrentDirectory();
const componentsDirectory = `${root}/src/components`;

// Each component's frontmatter is served as a TypeScript file beside it, so its relative imports resolve as they do in
// the component. An `.astro` import has no types outside Astro's own checker, so an import of a component resolves to
// that component's own served file, which ends in a function taking its `Props`: `ComponentProps<typeof Section>` then
// reads Section's properties, as HeroScroll's do. Any other `.astro` import is declared loosely.
const virtualSuffix = ".props.ts";
const ambientFile = `${root}/scripts/.component-modules.d.ts`;
const ambientText =
  'declare module "*.astro" { const component: any; export default component; }\n';

const options: ts.CompilerOptions = {
  target: ts.ScriptTarget.ESNext,
  module: ts.ModuleKind.ESNext,
  moduleResolution: ts.ModuleResolutionKind.Bundler,
  allowImportingTsExtensions: true,
  strict: true,
  noEmit: true,
  skipLibCheck: true,
  types: ["astro/client"],
};

const frontmatter = (source: string) =>
  source.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? "";

const servedSource = (source: string) => {
  const text = frontmatter(source);
  return /\b(?:interface|type)\s+Props\b/.test(text)
    ? `${text}\nexport default function Component(props: Props): unknown {\n  return props;\n}\n`
    : text;
};

let cached: { key: string; program: ts.Program } | undefined;

/** One program over every component, made again only when a component's source changes. */
const program = () => {
  const files = ts.sys.readDirectory(
    componentsDirectory,
    [".astro"],
    undefined,
    ["**/*.astro"],
  );
  const sources = new Map(
    files.map((file) => [
      `${file}${virtualSuffix}`,
      servedSource(ts.sys.readFile(file) ?? ""),
    ]),
  );
  const key = [...sources.values()].join("\0");
  if (cached?.key === key) return cached.program;

  const host = ts.createCompilerHost(options, true);
  const readFile = host.readFile.bind(host);
  const fileExists = host.fileExists.bind(host);
  host.readFile = (file) =>
    file === ambientFile ? ambientText : (sources.get(file) ?? readFile(file));
  host.fileExists = (file) =>
    file === ambientFile || sources.has(file) || fileExists(file);
  host.resolveModuleNameLiterals = (literals, containingFile) =>
    literals.map((literal) => {
      const served = literal.text.endsWith(".astro")
        ? `${ts.sys.resolvePath(`${containingFile}/../${literal.text}`)}${virtualSuffix}`
        : undefined;
      return served && sources.has(served)
        ? {
            resolvedModule: {
              resolvedFileName: served,
              extension: ts.Extension.Ts,
            },
          }
        : ts.resolveModuleName(literal.text, containingFile, options, host);
    });
  const created = ts.createProgram({
    rootNames: [...sources.keys(), ambientFile],
    options,
    host,
    oldProgram: cached?.program,
  });
  cached = { key, program: created };
  return created;
};

const literalText = (type: ts.Type, checker: ts.TypeChecker) => {
  if (type.isStringLiteral()) return JSON.stringify(type.value);
  if (type.isNumberLiteral()) return String(type.value);
  if (type.flags & ts.TypeFlags.BooleanLiteral)
    return checker.typeToString(type);
  return undefined;
};

/** The literal values of a type that is nothing but literals, or nothing when it holds anything else. */
const literals = (type: ts.Type, checker: ts.TypeChecker) => {
  const members = type.isUnion() ? type.types : [type];
  const texts = members.map((member) => literalText(member, checker));
  return texts.every((text): text is string => text !== undefined)
    ? texts
    : undefined;
};

/** A member's own type, without the `undefined` an optional member adds. */
const ownType = (symbol: ts.Symbol, checker: ts.TypeChecker) =>
  checker.getNonNullableType(checker.getTypeOfSymbol(symbol));

const isNever = (type: ts.Type) => (type.flags & ts.TypeFlags.Never) !== 0;

/** How one form of the properties declares a member. */
interface Form {
  symbol?: ts.Symbol;
  allowed: boolean;
  optional: boolean;
}

/** Reads the properties, attributes and slots of `src/components/<folder>/<Name>.astro`. */
export const componentDoc = (component: string): ComponentDoc => {
  const file = `${componentsDirectory}/${component}.astro`;
  const source = ts.sys.readFile(file);
  if (source === undefined)
    throw new Error(`No component at src/components/${component}.astro`);

  const created = program();
  const checker = created.getTypeChecker();
  const sourceFile = created.getSourceFile(`${file}${virtualSuffix}`);
  if (!sourceFile)
    throw new Error(`The program holds no source for ${component}`);

  const declaration = sourceFile.statements.find(
    (
      statement,
    ): statement is ts.InterfaceDeclaration | ts.TypeAliasDeclaration =>
      (ts.isInterfaceDeclaration(statement) ||
        ts.isTypeAliasDeclaration(statement)) &&
      statement.name.text === "Props",
  );
  const slots = slotNames(source);
  if (!declaration) return { props: [], attributes: [], slots };

  const propsType = checker.getTypeAtLocation(declaration.name);
  const forms = propsType.isUnion() ? propsType.types : [propsType];

  // Only the members the package declares, here or in a shared type such as `SeoProps`: those a component inherits from
  // Astro, such as every attribute of `<button>`, are told apart in one line.
  const ownMember = (symbol: ts.Symbol) =>
    symbol.declarations?.some((node) =>
      node.getSourceFile().fileName.startsWith(`${root}/src/`),
    ) ?? false;

  const names: string[] = [];
  const formsByName = new Map<string, Form[]>();
  forms.forEach((form, index) => {
    for (const symbol of checker.getPropertiesOfType(form)) {
      if (!ownMember(symbol)) continue;
      if (!formsByName.has(symbol.name)) {
        names.push(symbol.name);
        formsByName.set(
          symbol.name,
          forms.map(() => ({ allowed: false, optional: true })),
        );
      }
      formsByName.get(symbol.name)![index] = {
        symbol,
        allowed: !isNever(ownType(symbol, checker)),
        optional: (symbol.flags & ts.SymbolFlags.Optional) !== 0,
      };
    }
  });

  const { defaults, derived, order, rest } = destructure(sourceFile);
  const ordered = [
    ...order.filter((name) => formsByName.has(name)),
    ...names.filter((name) => !order.includes(name)),
  ];

  const valuesOf = (name: string, index: number) => {
    const symbol = formsByName.get(name)?.[index]?.symbol;
    return symbol ? (literals(ownType(symbol, checker), checker) ?? []) : [];
  };

  // The property that tells the forms apart, to lead each form's own sentences: `variant` most often, but Choice's forms
  // differ by `type`, and every one of them takes each `variant`.
  const formsProp =
    ["variant", ...ordered.filter((name) => name !== "variant")].find(
      (name) => {
        if (!formsByName.has(name) || forms.length < 2) return false;
        const seen = new Set<string>();
        return forms.every((_, index) => {
          const values = valuesOf(name, index);
          if (values.length === 0 || values.some((value) => seen.has(value)))
            return false;
          for (const value of values) seen.add(value);
          return true;
        });
      },
    ) ?? "variant";

  /** The property whose values tell when `name` is taken, as `variant` tells when Card's `icon` is. */
  const onlyWith = (name: string): PropDoc["only"] => {
    const memberForms = formsByName.get(name)!;
    if (memberForms.every((form) => form.allowed)) return undefined;
    const candidates = [
      "variant",
      ...ordered.filter((other) => other !== "variant"),
    ].filter((other) => other !== name && formsByName.has(other));
    for (const other of candidates) {
      const otherForms = formsByName.get(other)!;
      const discriminant = otherForms.every(
        (form, index) => form.allowed && valuesOf(other, index).length > 0,
      );
      if (discriminant) {
        const taken = new Set<string>();
        const refused = new Set<string>();
        memberForms.forEach((form, index) => {
          for (const value of valuesOf(other, index))
            (form.allowed ? taken : refused).add(value);
        });
        if ([...taken].every((value) => !refused.has(value)))
          return refused.size < taken.size
            ? { prop: other, values: [...refused], except: true }
            : { prop: other, values: [...taken], except: false };
      } else if (
        otherForms.every(
          (form, index) => form.allowed === memberForms[index]!.allowed,
        )
      ) {
        return { prop: other, values: [], except: false };
      }
    }
    return undefined;
  };

  /** The member's own declaration in one form, not the attribute of the same name it may be merged with. */
  const ownDeclaration = (symbol: ts.Symbol) =>
    symbol.declarations?.find(
      (node): node is ts.PropertySignature =>
        ts.isPropertySignature(node) &&
        node.getSourceFile().fileName.startsWith(`${root}/src/`),
    );

  const props = ordered.map((name): PropDoc => {
    const memberForms = formsByName.get(name)!;
    const allowedIndexes = memberForms.flatMap((form, index) =>
      form.allowed && form.symbol ? [index] : [],
    );
    const symbols = allowedIndexes.map((index) => memberForms[index]!.symbol!);
    const nodes = symbols
      .map((symbol) => ownDeclaration(symbol)?.type)
      .filter((node): node is ts.TypeNode => node !== undefined);

    const written = nodes.map((node) => literalsOfNode(node));
    let type: string;
    if (written.length > 0 && written.every((values) => values !== undefined)) {
      type = [...new Set(written.flat())].join(" | ");
    } else {
      const texts = nodes.map((node) => aliasText(node));
      type =
        [...new Set(texts)].join(" | ") ||
        checker.typeToString(ownType(symbols[0]!, checker));
    }

    const only = onlyWith(name);
    const tags = symbols.flatMap((symbol) => symbol.getJsDocTags(checker));
    const tagText = (tag: string) => {
      const found = tags.find((entry) => entry.name === tag);
      return found && ts.displayPartsToString(found.text).trim();
    };

    return {
      name,
      type,
      description: describe(
        allowedIndexes.map((index) => ({
          text: ts
            .displayPartsToString(
              memberForms[index]!.symbol!.getDocumentationComment(checker),
            )
            .replace(/\s+/g, " ")
            .trim(),
          values: valuesOf(only?.prop ?? formsProp, index),
        })),
      ),
      defaultValue: derived.has(name) ? undefined : defaults.get(name),
      defaultFrom: derived.get(name),
      required: memberForms.every((form) => form.allowed && !form.optional),
      only,
      min: tagText("min") || undefined,
      max: tagText("max") || undefined,
      integer: tags.some((entry) => entry.name === "int"),
    };
  });

  return {
    props,
    attributes: rest ? attributeElements(sourceFile) : [],
    slots,
  };
};

/** The values a type node writes out, in the author's order: literals, `boolean`, and unions of them through local
 * aliases. Nothing when it holds anything else. */
const literalsOfNode = (node: ts.TypeNode): string[] | undefined => {
  if (ts.isParenthesizedTypeNode(node)) return literalsOfNode(node.type);
  if (ts.isLiteralTypeNode(node)) return [node.getText()];
  if (node.kind === ts.SyntaxKind.BooleanKeyword) return ["boolean"];
  if (ts.isUnionTypeNode(node)) {
    const parts = node.types.map((part) => literalsOfNode(part));
    return parts.every((part) => part !== undefined) ? parts.flat() : undefined;
  }
  const alias = localAlias(node);
  return alias ? literalsOfNode(alias.type) : undefined;
};

/** The type alias a type node names in its own file, such as `Emphasis`. */
const localAlias = (node: ts.TypeNode) => {
  if (!ts.isTypeReferenceNode(node) || node.typeArguments) return undefined;
  const name = node.typeName.getText();
  return node
    .getSourceFile()
    .statements.find(
      (statement): statement is ts.TypeAliasDeclaration =>
        ts.isTypeAliasDeclaration(statement) && statement.name.text === name,
    );
};

/** A type as written, with a local alias, such as `ImageSource`, swapped for what it stands for. Only one level, so a
 * reader sees the names the component's own doc comments use. */
const aliasText = (node: ts.TypeNode) =>
  (localAlias(node)?.type ?? node).getText().replace(/\s+/g, " ");

const sentences = (text: string) =>
  text
    // A stop inside a word, as in `utils/message-thread.ts`, ends no sentence.
    .match(/(?:[^.!?]|[.!?](?!\s|$))+(?:[.!?]+(?=\s|$)|$)/g)
    ?.map((sentence) => sentence.trim()) ?? [];

/**
 * One description from a member's doc comment in each form of the properties. Sentences every form shares come first, once.
 * A form's own sentences follow, led by the values of the property that picks the form, such as `play`, unless they name
 * those values already, as "`arrow` has a shaft" does, or they are the first form's general words.
 */
const describe = (forms: { text: string; values: string[] }[]) => {
  const groups: { text: string; values: string[] }[] = [];
  for (const form of forms) {
    if (!form.text) continue;
    const group = groups.find((entry) => entry.text === form.text);
    if (group) group.values.push(...form.values);
    else groups.push({ text: form.text, values: [...form.values] });
  }
  if (groups.length <= 1) return groups[0]?.text ?? "";

  const split = groups.map((group) => sentences(group.text));
  const shared = split[0]!.filter((sentence) =>
    split.every((group) => group.includes(sentence)),
  );
  const own = groups.map((group, index) => ({
    values: [
      ...new Set(group.values.map((value) => value.replace(/^"|"$/g, ""))),
    ],
    text: split[index]!.filter((sentence) => !shared.includes(sentence)).join(
      " ",
    ),
  }));
  const namesItself = (entry: (typeof own)[number]) =>
    entry.values.some((value) => entry.text.includes(`\`${value}\``));
  const general = !namesItself(own[0]!) && own.slice(1).every(namesItself);
  return [
    ...shared,
    ...own
      .filter((entry) => entry.text)
      .map((entry, index) =>
        namesItself(entry) ||
        (general && index === 0) ||
        entry.values.length === 0
          ? entry.text
          : `${entry.values.map((value) => `\`${value}\``).join(", ")}: ${entry.text}`,
      ),
  ].join(" ");
};

/** The defaults and order of `const { … } = Astro.props`, and whether it gathers the rest. */
const destructure = (sourceFile: ts.SourceFile) => {
  const defaults = new Map<string, string>();
  const initializers = new Map<string, ts.Expression>();
  const bindings = new Map<string, string>();
  const order: string[] = [];
  let rest = false;
  const visit = (node: ts.Node) => {
    if (
      ts.isVariableDeclaration(node) &&
      ts.isObjectBindingPattern(node.name) &&
      node.initializer
    ) {
      let initializer: ts.Expression = node.initializer;
      while (
        ts.isAsExpression(initializer) ||
        ts.isParenthesizedExpression(initializer)
      )
        initializer = initializer.expression;
      if (initializer.getText() === "Astro.props") {
        for (const element of node.name.elements) {
          if (element.dotDotDotToken) {
            rest = true;
            continue;
          }
          const name = (element.propertyName ?? element.name)
            .getText()
            .replace(/^["']|["']$/g, "");
          order.push(name);
          bindings.set(element.name.getText(), name);
          if (element.initializer) {
            defaults.set(name, element.initializer.getText());
            initializers.set(name, element.initializer);
          }
        }
        return;
      }
    }
    ts.forEachChild(node, visit);
  };
  visit(sourceFile);

  // A default worked out from other properties reads as code no one can act on, such as `Tag` or a whole conditional, so
  // the list names the properties it comes from instead.
  const derived = new Map<string, { props: string[]; same: boolean }>();
  for (const [name, initializer] of initializers) {
    const used = new Set<string>();
    const find = (node: ts.Node) => {
      if (ts.isIdentifier(node) && bindings.has(node.text))
        used.add(bindings.get(node.text)!);
      ts.forEachChild(node, find);
    };
    find(initializer);
    used.delete(name);
    if (used.size > 0)
      derived.set(name, {
        props: [...used],
        same: ts.isIdentifier(initializer),
      });
  }
  return { defaults, derived, order, rest };
};

/** The elements named by `HTMLAttributes<"…">` in the frontmatter, the ones `...rest` passes attributes to. */
const attributeElements = (sourceFile: ts.SourceFile) => [
  ...new Set(
    // A member typed as attributes, such as SplitButton's `buttonAttrs`, hands them to one element; it is not what
    // `...rest` passes on.
    [
      ...sourceFile.text.matchAll(
        /(?<!\w\??:\s*(?:\w+<\s*)?)HTMLAttributes<"(\w+)">/g,
      ),
    ].map((match) => match[1]!),
  ),
];

/** The names of the slots the component reads or renders, `default` for the unnamed one, in the order they appear. */
const slotNames = (source: string) => {
  const found = [
    ...source.matchAll(
      /<slot\b([^>]*)>|Astro\.slots\.(?:has|render)\(\s*["']([^"']+)["']|slotContent\(\s*Astro\.slots\s*(?:,\s*["']([^"']+)["'])?/g,
    ),
  ];
  const names = found.map((match) =>
    match[1] !== undefined
      ? (match[1].match(/\bname=["']([^"']+)["']/)?.[1] ?? "default")
      : (match[2] ?? match[3] ?? "default"),
  );
  return [...new Set(names)];
};
