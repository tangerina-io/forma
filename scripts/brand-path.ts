/*
 * The drawing half of the brand build (scripts/brand.ts): pens that turn outlines into SVG path data and bounds, the
 * SVG path reader for the symbols, and the number formats of the files.
 *
 * The brand files must stay the same byte for byte while their inputs do not change, so every step here keeps one
 * fixed order of arithmetic: a curve's implied points, the arc to cubic split, the bounds of a curve and the rounding of
 * a number to three decimals. A cleaner formula that rounds one last bit differently would move a coordinate in the
 * files. scripts/brand.test.ts pins the outlines of two names and the bounds of a few paths.
 */

/** A point, x then y. */
export type Point = readonly [number, number];

/** A 2 × 3 affine matrix, `[xx, xy, yx, yy, dx, dy]`: a point maps to `(xx·x + yx·y + dx, xy·x + yy·y + dy)`. */
export type Matrix = readonly [number, number, number, number, number, number];

/** Where `matrix` puts `point`. */
export const transformPoint = (matrix: Matrix, [x, y]: Point): Point => {
  const [xx, xy, yx, yy, dx, dy] = matrix;
  return [xx * x + yx * y + dx, xy * x + yy * y + dy];
};

/** The matrix that applies `inner` first, then `outer`. */
export const combine = (outer: Matrix, inner: Matrix): Matrix => {
  const [xx1, xy1, yx1, yy1, dx1, dy1] = inner;
  const [xx2, xy2, yx2, yy2, dx2, dy2] = outer;
  return [
    xx1 * xx2 + xy1 * yx2,
    xx1 * xy2 + xy1 * yy2,
    yx1 * xx2 + yy1 * yx2,
    yx1 * xy2 + yy1 * yy2,
    xx2 * dx1 + yx2 * dy1 + dx2,
    xy2 * dx1 + yy2 * dy1 + dy2,
  ];
};

// The first of two equal values, as the bounds have always kept it (Math.min would prefer -0 over 0).
const smaller = (a: number, b: number) => (b < a ? b : a);
const larger = (a: number, b: number) => (b > a ? b : a);

/**
 * `value` with `digits` decimals, rounded half to even on its exact binary value, the way C's printf and Python's
 * format do. `toFixed` rounds a tie up instead, and keeps no minus sign on -0.
 */
export const fixed = (value: number, digits: number): string => {
  if (!Number.isFinite(value))
    throw new Error(`${value} is not a finite number`);
  const negative = value < 0 || Object.is(value, -0);
  // The exact value is mantissa × 2^exponent.
  const view = new DataView(new ArrayBuffer(8));
  view.setFloat64(0, Math.abs(value));
  const bits = view.getBigUint64(0);
  const biased = Number(bits >> 52n);
  let mantissa = bits & ((1n << 52n) - 1n);
  if (biased !== 0) mantissa |= 1n << 52n;
  const exponent = (biased === 0 ? 1 : biased) - 1075;
  const scaled = mantissa * 10n ** BigInt(digits);
  let units: bigint;
  if (exponent >= 0) units = scaled << BigInt(exponent);
  else {
    const divisor = 1n << BigInt(-exponent);
    units = scaled / divisor;
    const twice = (scaled % divisor) * 2n;
    if (twice > divisor || (twice === divisor && units % 2n === 1n))
      units += 1n;
  }
  const text = units.toString().padStart(digits + 1, "0");
  const whole = text.slice(0, text.length - digits);
  const decimals = text.slice(text.length - digits);
  return `${negative ? "-" : ""}${whole}${digits ? `.${decimals}` : ""}`;
};

/** A coordinate in path data: three decimals at most, with no trailing zeros and no bare point. */
export const coordinate = (value: number): string =>
  fixed(value, 3).replace(/0+$/, "").replace(/\.$/, "");

/**
 * A size in the `viewBox`, `width` and `height` attributes: rounded to three decimals and always written with a
 * decimal point, as in `24.0`.
 */
export const decimal = (value: number): string => {
  const text = fixed(value, 3).replace(/0+$/, "");
  return text.endsWith(".") ? `${text}0` : text;
};

/** A short number, such as the symbol's offset in a logo: six significant digits, no trailing zeros. */
export const short = (value: number): string =>
  String(Number(value.toPrecision(6)));

/**
 * Receives an outline one segment at a time. A pen keeps the current point itself and splits a run of TrueType
 * quadratic points at their implied on-curve points.
 */
export abstract class Pen {
  #current: Point | null = null;

  protected abstract onMove(point: Point): void;
  protected abstract onLine(point: Point): void;
  protected abstract onCubic(
    control1: Point,
    control2: Point,
    point: Point,
  ): void;
  protected abstract onQuadratic(control: Point, point: Point): void;
  protected abstract onClose(): void;
  protected abstract onEnd(): void;

  /** The current point, where the next segment starts. */
  protected get current(): Point | null {
    return this.#current;
  }

  moveTo(point: Point): void {
    this.onMove(point);
    this.#current = point;
  }

  lineTo(point: Point): void {
    this.onLine(point);
    this.#current = point;
  }

  /** A cubic Bézier: two control points, then the end. */
  curveTo(control1: Point, control2: Point, point: Point): void {
    this.onCubic(control1, control2, point);
    this.#current = point;
  }

  /**
   * A run of TrueType quadratic segments: off-curve points, then the on-curve end. Between two off-curve points
   * sits an implied on-curve point halfway. An end of `null` marks a contour with no on-curve point at all, which
   * starts at the point implied between its last and its first off-curve point.
   */
  qCurveTo(...points: (Point | null)[]): void {
    let run = points;
    if (run[run.length - 1] === null) {
      const [x, y] = run[run.length - 2]!;
      const [nx, ny] = run[0]!;
      const start: Point = [0.5 * (x + nx), 0.5 * (y + ny)];
      this.#current = start;
      this.onMove(start);
      run = [...run.slice(0, -1), start];
    }
    const controls = run as Point[];
    if (controls.length === 1) {
      this.lineTo(controls[0]!);
      return;
    }
    for (let index = 0; index < controls.length - 2; index++) {
      const [x, y] = controls[index]!;
      const [nx, ny] = controls[index + 1]!;
      const implied: Point = [0.5 * (x + nx), 0.5 * (y + ny)];
      this.onQuadratic(controls[index]!, implied);
      this.#current = implied;
    }
    const end = controls[controls.length - 1]!;
    this.onQuadratic(controls[controls.length - 2]!, end);
    this.#current = end;
  }

  closePath(): void {
    this.onClose();
    this.#current = null;
  }

  endPath(): void {
    this.onEnd();
    this.#current = null;
  }
}

/** Passes every segment through a matrix to another pen. */
export class TransformPen {
  readonly #target: Drawing;
  readonly #matrix: Matrix;

  constructor(target: Drawing, matrix: Matrix) {
    this.#target = target;
    this.#matrix = matrix;
  }

  moveTo(point: Point): void {
    this.#target.moveTo(transformPoint(this.#matrix, point));
  }

  lineTo(point: Point): void {
    this.#target.lineTo(transformPoint(this.#matrix, point));
  }

  curveTo(control1: Point, control2: Point, point: Point): void {
    const map = (value: Point) => transformPoint(this.#matrix, value);
    this.#target.curveTo(map(control1), map(control2), map(point));
  }

  qCurveTo(...points: (Point | null)[]): void {
    this.#target.qCurveTo(
      ...points.map((point) =>
        point === null ? null : transformPoint(this.#matrix, point),
      ),
    );
  }

  closePath(): void {
    this.#target.closePath();
  }

  endPath(): void {
    this.#target.endPath();
  }
}

/** What draws an outline: a pen, or a TransformPen in front of one. */
export type Drawing = Pick<
  Pen,
  "moveTo" | "lineTo" | "curveTo" | "qCurveTo" | "closePath" | "endPath"
>;

/**
 * Writes SVG path data. A line along an axis becomes `H` or `V`, a line to the current point is left out, and the
 * first line after a move needs no `L`.
 */
export class PathPen extends Pen {
  readonly #commands: string[] = [];
  #lastCommand: string | null = null;
  #lastX: number | null = null;
  #lastY: number | null = null;

  /** The path data so far. */
  get data(): string {
    return this.#commands.join("");
  }

  protected onMove(point: Point): void {
    // A move straight after a move replaces it.
    if (this.#lastCommand === "M") this.#commands.pop();
    this.#commands.push(`M${coordinate(point[0])} ${coordinate(point[1])}`);
    this.#lastCommand = "M";
    [this.#lastX, this.#lastY] = point;
  }

  protected onLine([x, y]: Point): void {
    if (x === this.#lastX && y === this.#lastY) return;
    let command: string | null;
    let text: string;
    if (x === this.#lastX) [command, text] = ["V", coordinate(y)];
    else if (y === this.#lastY) [command, text] = ["H", coordinate(x)];
    else if (this.#lastCommand === "M")
      [command, text] = [null, ` ${coordinate(x)} ${coordinate(y)}`];
    else [command, text] = ["L", `${coordinate(x)} ${coordinate(y)}`];
    if (command) this.#lastCommand = command;
    this.#commands.push(`${command ?? ""}${text}`);
    [this.#lastX, this.#lastY] = [x, y];
  }

  protected onCubic(control1: Point, control2: Point, point: Point): void {
    const text = [control1, control2, point]
      .map(([x, y]) => `${coordinate(x)} ${coordinate(y)}`)
      .join(" ");
    this.#commands.push(`C${text}`);
    this.#lastCommand = "C";
    [this.#lastX, this.#lastY] = point;
  }

  protected onQuadratic(control: Point, point: Point): void {
    this.#commands.push(
      `Q${coordinate(control[0])} ${coordinate(control[1])} ${coordinate(point[0])} ${coordinate(point[1])}`,
    );
    this.#lastCommand = "Q";
    [this.#lastX, this.#lastY] = point;
  }

  protected onClose(): void {
    this.#commands.push("Z");
    this.#lastCommand = "Z";
    this.#lastX = this.#lastY = null;
  }

  protected onEnd(): void {
    this.#lastCommand = null;
    this.#lastX = this.#lastY = null;
  }
}

/** The smallest box around the points, `[xMin, yMin, xMax, yMax]`. */
export type Bounds = [number, number, number, number];

const grow = (bounds: Bounds | null, [x, y]: Point): Bounds =>
  bounds
    ? [
        smaller(bounds[0], x),
        smaller(bounds[1], y),
        larger(bounds[2], x),
        larger(bounds[3], y),
      ]
    : [x, y, x, y];

const union = (a: Bounds, b: Bounds): Bounds => [
  smaller(a[0], b[0]),
  smaller(a[1], b[1]),
  larger(a[2], b[2]),
  larger(a[3], b[3]),
];

const inside = ([x, y]: Point, [xMin, yMin, xMax, yMax]: Bounds) =>
  xMin <= x && x <= xMax && yMin <= y && y <= yMax;

const boundsOf = (points: Point[]): Bounds => {
  let bounds: Bounds | null = null;
  for (const point of points) bounds = grow(bounds, point);
  return bounds!;
};

const EPSILON = 1e-10;

/** The real roots of a·t² + b·t + c, none when a and b are both near zero. */
const solveQuadratic = (a: number, b: number, c: number): number[] => {
  if (Math.abs(a) < EPSILON) return Math.abs(b) < EPSILON ? [] : [-c / b];
  const discriminant = b * b - 4.0 * a * c;
  if (!(discriminant >= 0.0)) return [];
  const root = Math.sqrt(discriminant);
  return [(-b + root) / 2.0 / a, (-b - root) / 2.0 / a];
};

/** The exact bounds of a quadratic Bézier, at its ends and where it turns. */
const quadraticBounds = (start: Point, control: Point, end: Point): Bounds => {
  const [cx, cy] = start;
  const bx = (control[0] - cx) * 2.0;
  const by = (control[1] - cy) * 2.0;
  const ax = end[0] - cx - bx;
  const ay = end[1] - cy - by;
  const roots: number[] = [];
  if (ax * 2.0 !== 0) roots.push(-bx / (ax * 2.0));
  if (ay * 2.0 !== 0) roots.push(-by / (ay * 2.0));
  const turns = roots
    .filter((t) => 0 <= t && t < 1)
    .map((t): Point => [ax * t * t + bx * t + cx, ay * t * t + by * t + cy]);
  return boundsOf([...turns, start, end]);
};

/** The exact bounds of a cubic Bézier, at its ends and where it turns. */
const cubicBounds = (
  start: Point,
  control1: Point,
  control2: Point,
  end: Point,
): Bounds => {
  const [dx, dy] = start;
  const cx = (control1[0] - dx) * 3.0;
  const cy = (control1[1] - dy) * 3.0;
  const bx = (control2[0] - control1[0]) * 3.0 - cx;
  const by = (control2[1] - control1[1]) * 3.0 - cy;
  const ax = end[0] - dx - cx - bx;
  const ay = end[1] - dy - cy - by;
  const inRange = (t: number) => 0 <= t && t < 1;
  const roots = [
    ...solveQuadratic(ax * 3.0, bx * 2.0, cx).filter(inRange),
    ...solveQuadratic(ay * 3.0, by * 2.0, cy).filter(inRange),
  ];
  const turns = roots.map((t): Point => [
    ax * t * t * t + bx * t * t + cx * t + dx,
    ay * t * t * t + by * t * t + cy * t + dy,
  ]);
  return boundsOf([...turns, start, end]);
};

/** Measures the exact bounds of what it draws, curves included, not only their control points. */
export class BoundsPen extends Pen {
  #bounds: Bounds | null = null;
  #start: Point | null = null;

  /** The bounds so far, or null when nothing was drawn. */
  get bounds(): Bounds | null {
    return this.#bounds;
  }

  #addStart(): void {
    if (this.#start === null) return;
    this.#bounds = grow(this.#bounds, this.#start);
    this.#start = null;
  }

  protected onMove(point: Point): void {
    this.#start = point;
    this.#addStart();
  }

  protected onLine(point: Point): void {
    this.#addStart();
    this.#bounds = grow(this.#bounds, point);
  }

  protected onCubic(control1: Point, control2: Point, point: Point): void {
    this.#addStart();
    let bounds = grow(this.#bounds, point);
    if (!inside(control1, bounds) || !inside(control2, bounds))
      bounds = union(
        bounds,
        cubicBounds(this.current!, control1, control2, point),
      );
    this.#bounds = bounds;
  }

  protected onQuadratic(control: Point, point: Point): void {
    this.#addStart();
    let bounds = grow(this.#bounds, point);
    if (!inside(control, bounds))
      bounds = union(bounds, quadraticBounds(this.current!, control, point));
    this.#bounds = bounds;
  }

  protected onClose(): void {}

  protected onEnd(): void {}
}

/** Draws to several pens at once. */
export class TeePen extends Pen {
  readonly #pens: Pen[];

  constructor(...pens: Pen[]) {
    super();
    this.#pens = pens;
  }

  override moveTo(point: Point): void {
    for (const pen of this.#pens) pen.moveTo(point);
  }

  override lineTo(point: Point): void {
    for (const pen of this.#pens) pen.lineTo(point);
  }

  override curveTo(control1: Point, control2: Point, point: Point): void {
    for (const pen of this.#pens) pen.curveTo(control1, control2, point);
  }

  override qCurveTo(...points: (Point | null)[]): void {
    for (const pen of this.#pens) pen.qCurveTo(...points);
  }

  override closePath(): void {
    for (const pen of this.#pens) pen.closePath();
  }

  override endPath(): void {
    for (const pen of this.#pens) pen.endPath();
  }

  protected onMove(): void {}
  protected onLine(): void {}
  protected onCubic(): void {}
  protected onQuadratic(): void {}
  protected onClose(): void {}
  protected onEnd(): void {}
}

/** A sine or cosine snapped to 0, 1 or -1 when within 1e-15 of it, so a quarter turn stays exact. */
const snap = (value: number) =>
  Math.abs(value) < 1e-15
    ? 0
    : value > 1 - 1e-15
      ? 1
      : value < -1 + 1e-15
        ? -1
        : value;

/** The matrix of a turn by `angle` radians. */
const turn = (angle: number): Matrix => {
  const [cos, sin] = [snap(Math.cos(angle)), snap(Math.sin(angle))];
  return [cos, sin, -sin, cos, 0, 0];
};

/** Draws an SVG elliptical arc as cubic Béziers, one for each quarter turn or less. */
const drawArc = (
  pen: Drawing,
  from: Point,
  radiusX: number,
  radiusY: number,
  rotation: number,
  large: boolean,
  sweep: boolean,
  to: Point,
): void => {
  let rx = Math.abs(radiusX);
  let ry = Math.abs(radiusY);
  // A zero radius or a zero length draws nothing here; the path reader moves on to the end point.
  if (!(rx && ry)) return;
  if (from[0] === to[0] && from[1] === to[1]) return;
  const angle = rotation * (Math.PI / 180);
  const identity: Matrix = [1, 0, 0, 1, 0, 0];
  const middle = transformPoint(combine(identity, turn(-angle)), [
    (from[0] - to[0]) * 0.5,
    (from[1] - to[1]) * 0.5,
  ]);
  const scale =
    (middle[0] * middle[0]) / (rx * rx) + (middle[1] * middle[1]) / (ry * ry);
  if (scale > 1) {
    rx *= Math.sqrt(scale);
    ry *= Math.sqrt(scale);
  }
  const unit = combine([1 / rx, 0, 0, 1 / ry, 0, 0], turn(-angle));
  const toUnit = (point: Point): Point => transformPoint(unit, point);
  let point1 = toUnit(from);
  let point2 = toUnit(to);
  let delta: Point = [point2[0] - point1[0], point2[1] - point1[1]];
  const distance = delta[0] * delta[0] + delta[1] * delta[1];
  let factor = Math.sqrt(Math.max(1 / distance - 0.25, 0.0));
  if (sweep === large) factor = -factor;
  delta = [delta[0] * factor, delta[1] * factor];
  const center: Point = [
    (point1[0] + point2[0]) * 0.5 + -delta[1],
    (point1[1] + point2[1]) * 0.5 + delta[0],
  ];
  point1 = [point1[0] - center[0], point1[1] - center[1]];
  point2 = [point2[0] - center[0], point2[1] - center[1]];
  const theta1 = Math.atan2(point1[1], point1[0]);
  const theta2 = Math.atan2(point2[1], point2[0]);
  let arc = theta2 - theta1;
  if (arc < 0 && sweep) arc += 2 * Math.PI;
  else if (arc > 0 && !sweep) arc -= 2 * Math.PI;
  const back = combine(combine(identity, turn(angle)), [rx, 0, 0, ry, 0, 0]);
  const fromUnit = (point: Point): Point => transformPoint(back, point);
  // The 0.001 keeps an arc of exactly a quarter turn, after atan2's rounding, from splitting in two.
  const segments = Math.ceil(Math.abs(arc / (0.5 * Math.PI + 0.001)));
  for (let index = 0; index < segments; index++) {
    const start = theta1 + (index * arc) / segments;
    const end = theta1 + ((index + 1) * arc) / segments;
    const t = (4 / 3) * Math.tan(0.25 * (end - start));
    if (!Number.isFinite(t)) return;
    const [sinStart, cosStart, sinEnd, cosEnd] = [
      Math.sin(start),
      Math.cos(start),
      Math.sin(end),
      Math.cos(end),
    ];
    const control1: Point = [
      cosStart - t * sinStart + center[0],
      sinStart + t * cosStart + center[1],
    ];
    const target: Point = [cosEnd + center[0], sinEnd + center[1]];
    const control2: Point = [target[0] + t * sinEnd, target[1] + -t * cosEnd];
    pen.curveTo(fromUnit(control1), fromUnit(control2), fromUnit(target));
  }
};

/**
 * Draws SVG path data, such as an icon's `d` attribute, with absolute and relative M, L, H, V, C, Q, A and Z. Arcs
 * become cubic Béziers. S and T, which no symbol uses, are refused.
 */
export const drawSvgPath = (data: string, pen: Drawing): void => {
  const tokens =
    data.match(
      /[MmLlHhVvCcQqAaZzSsTt]|[-+]?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?/g,
    ) ?? [];
  let index = 0;
  const number = () => {
    const token = tokens[index++];
    if (token === undefined || /^[a-z]$/i.test(token))
      throw new Error(`path data ends too early: ${data}`);
    return Number(token);
  };
  // An arc's flags are one digit each and may touch what follows, as in "a1 1 0 012 0".
  const flag = () => {
    const token = tokens[index];
    if (token === undefined || !/^[01]/.test(token))
      throw new Error(`an arc flag is not 0 or 1: ${data}`);
    if (token.length === 1) index++;
    else tokens[index] = token.slice(1);
    return token[0] === "1";
  };
  let current: Point = [0, 0];
  let start: Point | null = null;
  let command: string | null = null;
  let absolute = true;
  while (index < tokens.length) {
    const token = tokens[index]!;
    if (/^[a-z]$/i.test(token)) {
      index++;
      absolute = token === token.toUpperCase();
      command = token.toUpperCase();
    } else if (command === null)
      throw new Error(`path data starts without a command: ${data}`);
    const offset = (point: Point): Point =>
      absolute ? point : [point[0] + current[0], point[1] + current[1]];
    switch (command) {
      case "M": {
        current = offset([number(), number()]);
        if (start !== null) pen.endPath();
        pen.moveTo(current);
        start = current;
        // Numbers after a move draw lines.
        command = "L";
        break;
      }
      case "Z": {
        if (start === null)
          throw new Error(`path data closes a path it never started: ${data}`);
        if (current[0] !== start[0] || current[1] !== start[1])
          pen.lineTo(start);
        pen.closePath();
        current = start;
        start = null;
        command = null;
        break;
      }
      case "L": {
        current = offset([number(), number()]);
        pen.lineTo(current);
        break;
      }
      case "H": {
        const x = number();
        current = [absolute ? x : x + current[0], current[1]];
        pen.lineTo(current);
        break;
      }
      case "V": {
        const y = number();
        current = [current[0], absolute ? y : y + current[1]];
        pen.lineTo(current);
        break;
      }
      case "C": {
        const control1 = offset([number(), number()]);
        const control2 = offset([number(), number()]);
        current = offset([number(), number()]);
        pen.curveTo(control1, control2, current);
        break;
      }
      case "Q": {
        const control = offset([number(), number()]);
        current = offset([number(), number()]);
        pen.qCurveTo(control, current);
        break;
      }
      case "A": {
        const [rx, ry, rotation] = [
          Math.abs(number()),
          Math.abs(number()),
          number(),
        ];
        const large = flag();
        const sweep = flag();
        const end = offset([number(), number()]);
        drawArc(pen, current, rx, ry, rotation, large, sweep, end);
        current = end;
        break;
      }
      default:
        throw new Error(
          `path data uses ${command}, which the brand build does not draw: ${data}`,
        );
    }
  }
  if (start !== null) pen.endPath();
};
