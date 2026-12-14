import assert from "node:assert/strict";
import { test } from "node:test";
import { componentDoc } from "./props.ts";

const prop = (component: string, name: string) => {
  const found = componentDoc(component).props.find(
    (entry) => entry.name === name,
  );
  assert.ok(found, `${component} has no property ${name}`);
  return found;
};

test("reads properties in the destructure's order, with their defaults", () => {
  const names = componentDoc("interactive/Button").props.map(
    (entry) => entry.name,
  );
  assert.deepEqual(names.slice(0, 3), ["render", "variant", "emphasis"]);
  assert.equal(prop("interactive/Button", "variant").defaultValue, '"main"');
  assert.equal(prop("interactive/Button", "render").defaultValue, "true");
});

test("writes out a union of literals through a local alias", () => {
  assert.equal(
    prop("interactive/Button", "emphasis").type,
    '"primary" | "secondary" | "danger" | "media"',
  );
});

test("leaves out the attributes a component inherits, and names their elements", () => {
  const doc = componentDoc("interactive/Button");
  assert.ok(!doc.props.some((entry) => entry.name === "onclick"));
  assert.deepEqual(doc.attributes, ["button", "a"]);
  assert.deepEqual(doc.slots, ["default"]);
});

test("says which variants take a property", () => {
  assert.deepEqual(prop("item/Card", "image").only, {
    prop: "variant",
    values: ['"cover"', '"stacked"'],
    except: false,
  });
  assert.deepEqual(prop("interactive/Button", "emphasis").only, {
    prop: "variant",
    values: ['"link"'],
    except: true,
  });
});

test("reads @min, @max and @int", () => {
  const xsmall = prop("wrapper/Grid", "xsmall");
  assert.equal(xsmall.min, "1");
  assert.equal(xsmall.max, "12");
  assert.equal(xsmall.integer, true);
});

test("marks a property every form requires", () => {
  assert.equal(prop("content/TableOfContents", "headings").required, true);
  assert.equal(prop("content/TableOfContents", "label").required, false);
});

test("reads the properties of a shared type, such as SeoProps", () => {
  assert.equal(prop("utility/BaseHead", "title").type, "string");
});

test("names the properties a default comes from, in place of its code", () => {
  const variant = prop("typography/Heading", "variant");
  assert.equal(variant.defaultValue, undefined);
  assert.deepEqual(variant.defaultFrom, { props: ["tag"], same: true });
  assert.deepEqual(prop("form/InputList", "maxLength").defaultFrom, {
    props: ["type"],
    same: false,
  });
});

test("leads each form's own sentences with the property that tells the forms apart", () => {
  assert.match(prop("form/Choice", "name").description, /^`checkbox`: /);
});

test("leaves out a member typed as attributes from the attributes line", () => {
  assert.deepEqual(componentDoc("interactive/SplitButton").attributes, ["div"]);
});

test("reads the properties a component takes from another, through ComponentProps", () => {
  assert.deepEqual(
    componentDoc("section/HeroScroll").props.map((entry) => entry.name),
    [
      "render",
      "src",
      "webmSrc",
      "smallSrc",
      "smallWebmSrc",
      "poster",
      "label",
      "theme",
      "paddingTop",
      "paddingBottom",
    ],
  );
  assert.equal(prop("section/HeroScroll", "theme").defaultValue, '"dark"');
});
