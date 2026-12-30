// Jepara-style scrollwork, generated as line paths so it can be "carved" by drawing the stroke.
const pathOf = (segments) =>
  `M${segments[0][0]}` + segments.map(([, b, c, d]) => `C${b} ${c} ${d}`).join("");

// Point and direction of travel at t on a cubic bezier.
function along([a, b, c, d], t) {
  const u = 1 - t;
  const [x, y] = [0, 1].map(
    (k) => u ** 3 * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t ** 3 * d[k]
  );
  const [dx, dy] = [0, 1].map(
    (k) => u * u * (b[k] - a[k]) + 2 * u * t * (c[k] - b[k]) + t * t * (d[k] - c[k])
  );
  return { x, y, heading: Math.atan2(dy, dx) };
}

// A spiral that leaves the vine along its tangent. dir 1 turns clockwise, -1 counterclockwise.
function curl({ x, y, heading }, dir, radius, turns = 1.7) {
  const normal = heading + (dir * Math.PI) / 2;
  const cx = x + radius * Math.cos(normal);
  const cy = y + radius * Math.sin(normal);
  const steps = 90;
  const points = [];
  for (let i = 0; i <= steps; i += 1) {
    const t = i / steps;
    const r = radius * (1 - 0.9 * t ** 1.25);
    const a = normal + Math.PI + dir * t * turns * Math.PI * 2;
    points.push(`${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}`);
  }
  return `M${points.join("L")}`;
}

// Right half of a symmetrical panel; the left half is the same group mirrored.
const STEM = [
  [[60, 580], [200, 550], [165, 430], [210, 340]],
  [[210, 340], [255, 250], [235, 130], [140, 70]],
];
// `at` is how far along the stem a line sprouts, so it never appears before the stem gets there.
const HALF = [
  { d: pathOf(STEM), at: 0 },
  { d: curl(along(STEM[0], 0.4), 1, 74), at: 0.2 },
  { d: curl(along(STEM[0], 0.92), 1, 70), at: 0.45 },
  { d: curl(along(STEM[1], 0.42), 1, 62), at: 0.7 },
  { d: curl(along(STEM[1], 1), -1, 50), at: 1 },
];

// Entrance: a pair of carved doors, like the gebyok of a Jepara house, that swings open once.
export function Gate() {
  return (
    <div className="gate" aria-hidden="true">
      {["left", "right"].map((side) => (
        <div key={side} className={`gate-door gate-${side}`}>
          {/* Drawn for the right door; CSS mirrors the left one */}
          <svg viewBox="0 0 400 800" preserveAspectRatio="xMinYMid meet">
            <path d="M24 24H376V776H24Z" pathLength="1" style={{ "--at": 0 }} />
            <path d="M44 640H356V756H44ZM200 640V756" pathLength="1" style={{ "--at": 0.3 }} />
            <path d="M0 330A70 70 0 0 1 0 470" pathLength="1" style={{ "--at": 0.5 }} />
            {HALF.map(({ d, at }) => (
              <path key={d} d={d} transform="translate(0 40)" pathLength="1" style={{ "--at": at }} />
            ))}
          </svg>
        </div>
      ))}
    </div>
  );
}

export function Halo() {
  return (
    <svg className="halo" viewBox="-380 0 760 580" aria-hidden="true">
      {[1, -1].map((side) => (
        <g key={side} transform={`scale(${side} 1)`}>
          {HALF.map(({ d, at }) => (
            <path key={d} d={d} pathLength="1" style={{ "--at": at }} />
          ))}
        </g>
      ))}
    </svg>
  );
}

// ---------------------------------------------------------------------------
// The journey: one 5200 x 1000 drawing, five screens wide, that travels past as you scroll.
// `x` on every piece is its position in the drawing; CSS uses it to time the drawing.
// ---------------------------------------------------------------------------
const VINE = [
  [[1120, 700], [1200, 580], [1290, 580], [1380, 700]],
  [[1380, 700], [1470, 820], [1570, 820], [1660, 700]],
  [[1660, 700], [1740, 590], [1820, 600], [1900, 690]],
];
// Sea, shore, carving, laptop, Semarang, circuit: a single line from start to end.
const ROAD =
  "M-20 770q30 -26 60 0" + "t60 0".repeat(9) + "C620 770 640 700 700 700H1120" +
  pathOf(VINE).replace(/^M[^C]*/, "") +
  "C1940 740 1990 760 2080 760H4050L4110 700H4400L4460 640H5000L5060 700H5240";

const wave = (y, from) => `M${from} ${y}q30 -22 60 0` + "t60 0".repeat(8);
const arch = (x, y, w, h) => `M${x} ${y}v-${h}a${w / 2} ${w / 2} 0 0 1 ${w} 0v${h}`;
const tower = (x) =>
  `M${x} 760V480H${x + 90}V760M${x - 8} 480C${x - 8} 405 ${x + 98} 405 ${x + 98} 480ZM${x + 45} 422V370`;

const LINES = [
  // Jepara: the sea and a wooden house
  { x: 20, d: wave(830, 0) },
  { x: 60, d: wave(885, 60) },
  { x: 650, d: "M650 700C664 620 650 560 676 500M676 500C640 470 600 480 584 520M676 500C650 450 610 440 584 460M676 500C690 455 730 445 760 466M676 500C715 480 750 500 762 535" },
  { x: 780, d: "M770 560L850 535L880 450H990L1020 535L1100 560Z" },
  { x: 800, d: "M800 560V700M870 560V700M1000 560V700M1070 560V700" },
  { x: 890, d: arch(903, 700, 64, 70) },
  // The carving
  { x: 1190, d: curl(along(VINE[0], 0.32), -1, 56) },
  { x: 1215, d: curl(along(VINE[0], 0.42), 1, 62) },
  { x: 1470, d: curl(along(VINE[1], 0.3), 1, 52) },
  { x: 1500, d: curl(along(VINE[1], 0.42), -1, 64) },
  { x: 1650, d: curl(along(VINE[1], 0.95), -1, 58) },
  { x: 1750, d: curl(along(VINE[2], 0.4), 1, 58) },
  // The laptop
  { x: 2180, d: "M2210 730V515a18 18 0 0 1 18 -18H2532a18 18 0 0 1 18 18V730M2170 730H2590L2610 760H2150Z" },
  // Semarang: Lawang Sewu and Tugu Muda
  { x: 3060, d: tower(3080) },
  { x: 3170, d: "M3170 560L3215 490H3545L3590 560ZM3170 660H3590" },
  ...[0, 1, 2, 3, 4, 5].flatMap((i) => [
    { x: 3190 + i * 65, d: arch(3192 + i * 65, 650, 36, 40) },
    { x: 3200 + i * 65, d: arch(3192 + i * 65, 760, 36, 50) },
  ]),
  { x: 3580, d: tower(3590) },
  { x: 3800, d: "M3780 760V735H3910V760M3805 735L3828 620C3822 585 3838 560 3845 520C3854 560 3870 585 3862 620L3885 735" },
];

const CODE = [
  [0, 90], [30, 150], [60, 110], [60, 190], [30, 70], [0, 130], [30, 170],
];

// Systems built in 2026, wired to the circuit. `y` is the card centre, `road` the line it hangs from.
const SYSTEMS = [
  { x: 4190, y: 560, road: 700, d: "M-34 -14L0 -32L34 -14V22L0 40L-34 22ZM-34 -14L0 4L34 -14M0 4V40" },
  { x: 4330, y: 840, road: 700, d: "M-42 -24H42V-8a9 9 0 0 0 0 18V26H-42V10a9 9 0 0 0 0 -18ZM12 -24V26" },
  { x: 4540, y: 490, road: 640, d: "M-38 32H38M-26 32V4M0 32V-28M26 32V-10" },
  { x: 4710, y: 800, road: 640, d: "M-40 -30H40V24H-40ZM-24 -12H24M-24 2H6M18 24V42L26 36L34 42V24" },
  { x: 4890, y: 490, road: 640, d: "M-20 -32L-42 0L-20 32M20 -32L42 0L20 32M8 -36L-8 36" },
];

const at = (x) => ({ "--x": x / 10 });

export function Journey() {
  return (
    <svg className="journey-art" viewBox="0 0 5200 1000" aria-hidden="true">
      {/* Mount Muria behind Jepara, Mount Ungaran behind Semarang */}
      <g className="journey-far">
        <path d="M250 760C480 700 620 430 760 420C830 415 860 470 920 460C1040 440 1200 700 1420 760Z" />
        <path d="M2120 760C2320 690 2470 470 2600 400C2650 375 2690 380 2740 420C2860 520 3000 700 3240 760Z" />
      </g>

      {LINES.map(({ x, d }) => (
        <path key={d} d={d} pathLength="1" className="journey-line" style={at(x)} />
      ))}

      <g className="journey-boat">
        <path d="M150 716H340L306 768H186Z" />
        <path d="M244 716V545M252 560C320 600 334 650 334 700H252ZM236 590L172 700H236Z" />
      </g>

      {CODE.map(([indent, width], i) => (
        <rect key={i} x={2240 + indent} y={528 + i * 27} width={width} height="11" rx="5.5"
          className="journey-code" style={at(2240 + i * 45)} />
      ))}
      {["{ }", "</>", "( )"].map((glyph, i) => (
        <text key={glyph} x={2680 + i * 130} y={[690, 590, 700][i]} className="journey-glyph" style={at(2680 + i * 110)}>
          {glyph}
        </text>
      ))}

      {SYSTEMS.map(({ x, y, road, d }) => (
        <g key={x} style={at(x)}>
          <path d={`M${x} ${road}V${y}`} pathLength="1" className="journey-line" />
          <g className="journey-system">
            <rect x={x - 72} y={y - 66} width="144" height="132" rx="26" />
            <path d={d} transform={`translate(${x} ${y})`} />
          </g>
        </g>
      ))}

      <path d={ROAD} pathLength="1" className="journey-road" />
      {/* The tool that draws the road: a chisel first, a cursor after the laptop */}
      <g className="journey-tool" style={{ offsetPath: `path("${ROAD}")` }}>
        <path className="journey-chisel" d="M0 0L6 -30L52 -76L70 -58L24 -12ZM58 -82L96 -120a13 13 0 0 1 18 0a13 13 0 0 1 0 18L76 -64Z" />
        <path className="journey-cursor" d="M0 0V-0L0 62L16 47L27 72L40 66L29 42H52Z" />
      </g>
    </svg>
  );
}
