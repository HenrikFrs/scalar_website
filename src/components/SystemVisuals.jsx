import React from "react";

// Diagrams for the "How it works" steps. Drawn as SVG in the site's own
// language: hairlines, small square dots, the blue and coral accents and
// grey mono labels, with a little motion and as few words as possible.
// Motion classes (viz-*) live in index.css and stop for reduced motion.

const W = 480;
const H = 240;
const CORAL = "#f96d57";

// Grey mono caption, like the eyebrow labels
const Label = ({ x, y, children, anchor = "middle", className = "fill-muted" }) => (
  <text
    x={x}
    y={y}
    textAnchor={anchor}
    className={`font-mono font-bold uppercase ${className}`}
    style={{ fontSize: 10, letterSpacing: "0.08em" }}
  >
    {children}
  </text>
);

const Frame = ({ children, label }) => (
  <svg
    viewBox={`0 0 ${W} ${H}`}
    className="w-full max-w-[540px] h-auto select-none overflow-visible"
    role="img"
    aria-label={label}
  >
    {children}
  </svg>
);

// Stable pseudo-random numbers, so the pictures don't change between renders
const rand = (n) => {
  const x = Math.sin(n * 91.345) * 47453.5453;
  return x - Math.floor(x);
};

// 1. One domain feeds a column of 3 inboxes, which send in a steady flow
export const InfraVisual = ({
  domain = "Domain",
  inboxes = "3 inboxes",
  sending = "Sending",
  label = "One domain with 3 inboxes, each sending a steady flow of emails",
}) => {
  const size = 18;
  const step = 36;
  const gx = 172;
  const rows = [0, 1, 2];
  const last = rows.length - 1;
  const gy = 120 - (last * step + size) / 2; // Column centred on the domain
  const rowY = (r) => gy + r * step + size / 2;
  const gridRight = gx + size;

  return (
    <Frame label={label}>
      {/* Domain */}
      <rect x="40" y="98" width="44" height="44" className="fill-none stroke-foreground/30" />
      <rect x="58" y="116" width="8" height="8" className="fill-brand" />
      <Label x={62} y={172}>{domain}</Label>

      {/* Branches to each row of inboxes */}
      <path
        d={`M84 120H148M148 ${rowY(0)}V${rowY(last)}${rows
          .map((r) => `M148 ${rowY(r)}H${gx - 6}`)
          .join("")}`}
        className="fill-none stroke-foreground/20"
      />

      {/* Inboxes, all sending, pulsing out of step */}
      {rows.map((r) => (
        <rect
          key={r}
          x={gx}
          y={gy + r * step}
          width={size}
          height={size}
          className="fill-brand viz-pulse"
          style={{ animationDelay: `${(-rand(r + 40) * 3).toFixed(2)}s` }}
        />
      ))}
      <Label x={gx + size / 2} y={gy + last * step + size + 28}>
        {inboxes}
      </Label>

      {/* Outgoing mail: a faint track per row with a blue pulse moving out */}
      {rows.map((r) => (
        <g key={r}>
          <path
            d={`M${gridRight + 8} ${rowY(r)}H440`}
            className="fill-none stroke-foreground/10"
          />
          <path
            d={`M${gridRight + 8} ${rowY(r)}H440`}
            className="fill-none stroke-brand viz-flow"
            style={{ animationDelay: `${(-r * 0.55).toFixed(2)}s` }}
          />
        </g>
      ))}
      <Label x={440} y={gy + last * step + size + 28} anchor="end">
        {sending}
      </Label>
    </Frame>
  );
};

// 2. Every company in the market, scanned and sorted: blue fits the ICP,
//    coral is on the do-not-contact list, grey is filtered out
const targetingLegend = { fit: "Fit", out: "No fit", dnc: "Do not contact" };

export const TargetingVisual = ({
  legend = targetingLegend,
  label = "Every company in the market checked against the ideal customer profile",
}) => {
  const cols = 13;
  const rowsN = 6;
  const x0 = 60;
  const y0 = 44;
  const dx = 30;
  const dy = 26;
  const dots = [];
  for (let r = 0; r < rowsN; r++) {
    for (let c = 0; c < cols; c++) {
      const v = rand(r * cols + c + 7);
      const status = v > 0.72 ? "fit" : v < 0.07 ? "dnc" : "out";
      dots.push({ x: x0 + c * dx, y: y0 + r * dy, status, key: `${r}-${c}` });
    }
  }
  const fieldBottom = y0 + (rowsN - 1) * dy;

  return (
    <Frame label={label}>
      {dots.map(({ x, y, status, key }) => (
        <rect
          key={key}
          x={x - 2}
          y={y - 2}
          width="4"
          height="4"
          className={
            status === "fit"
              ? "fill-brand"
              : status === "dnc"
                ? ""
                : "fill-foreground/20"
          }
          fill={status === "dnc" ? CORAL : undefined}
        />
      ))}

      {/* Scan line sweeping across the field */}
      <g className="viz-scan">
        <rect x={x0 - 20} y={y0 - 16} width="20" height={fieldBottom - y0 + 32} fill="url(#scan-fade)" />
        <path d={`M${x0} ${y0 - 16}V${fieldBottom + 16}`} className="stroke-brand" />
      </g>
      <defs>
        <linearGradient id="scan-fade" x1="0" x2="1">
          <stop offset="0" stopColor="rgb(37 99 235)" stopOpacity="0" />
          <stop offset="1" stopColor="rgb(37 99 235)" stopOpacity="0.18" />
        </linearGradient>
      </defs>

      {/* Legend; each entry starts after the previous label (8 units
          per mono capital, which keeps the English legend where it was) */}
      <g transform={`translate(${x0 - 2} ${fieldBottom + 40})`}>
        {[
          { text: legend.fit, className: "fill-brand" },
          { text: legend.out, className: "fill-foreground/20" },
          { text: legend.dnc, fill: CORAL },
        ].reduce(
          (acc, item) => {
            const x = acc.x;
            acc.items.push(
              <g key={item.text}>
                <rect x={x} y="-7" width="6" height="6" className={item.className} fill={item.fill} />
                <Label x={x + 14} y={0} anchor="start">{item.text}</Label>
              </g>,
            );
            acc.x = x + 14 + item.text.length * 8 + 32;
            return acc;
          },
          { x: 0, items: [] },
        ).items}
      </g>
    </Frame>
  );
};

// 3. Variants run side by side; the winner scales, the weakest is replaced
const variants = [
  { name: "A", rate: 2.6, state: "testing" },
  { name: "B", rate: 4.1, state: "winner" },
  { name: "C", rate: 0.4, state: "replaced" },
  { name: "D", rate: 1.8, state: "testing" },
];

export const MessagingVisual = ({
  data = variants,
  max = 4.5,
  label = "Message variants compared by reply rate; the winner scales",
}) => {
  const trackX = 84;
  const trackW = 290;
  return (
    <Frame label={label}>
      {data.map(({ name, rate, state }, i) => {
        const y = 52 + i * 46;
        const w = (rate / max) * trackW;
        const winner = state === "winner";
        const replaced = state === "replaced";
        return (
          <g key={name}>
            <Label
              x={48}
              y={y + 4}
              anchor="start"
              className={winner ? "fill-foreground" : "fill-muted"}
            >
              {name}
            </Label>
            <path d={`M${trackX} ${y}H${trackX + trackW}`} className="stroke-foreground/10" />
            <rect
              x={trackX}
              y={y - 3}
              width={w}
              height="6"
              className={`viz-grow ${
                winner
                  ? "fill-brand"
                  : replaced
                    ? "fill-foreground/10"
                    : "fill-foreground/30"
              }`}
              style={{ animationDelay: `${i * 0.12}s` }}
            />
            <Label
              x={436}
              y={y + 4}
              anchor="end"
              className={winner ? "fill-brand" : "fill-muted"}
            >
              {`${rate.toFixed(1)}%`}
            </Label>
          </g>
        );
      })}
    </Frame>
  );
};

// 4. A reply, answered within minutes, becomes a booked meeting
export const ReplyVisual = ({
  names = ["Reply", "Answer", "Meeting"],
  time = "6 min",
  label = "A reply answered within six minutes and turned into a booked meeting",
}) => {
  const y = 112;
  const nodes = [76, 240, 404].map((x, i) => ({ x, label: names[i] }));
  return (
    <Frame label={label}>
      <path d={`M${nodes[0].x} ${y}H${nodes[2].x}`} className="stroke-foreground/20" />
      {/* A dot travelling along the line */}
      <rect x={nodes[0].x - 2} y={y - 2} width="4" height="4" className="fill-brand viz-travel" />

      {/* Time between reply and answer */}
      {time && (
        <Label x={(nodes[0].x + nodes[1].x) / 2} y={y - 14}>{time}</Label>
      )}

      {nodes.map(({ x, label }, i) => {
        const last = i === nodes.length - 1;
        return (
          <g key={label}>
            {last && (
              <rect
                x={x - 22}
                y={y - 22}
                width="44"
                height="44"
                className="fill-none stroke-brand viz-ring"
              />
            )}
            <rect
              x={x - 14}
              y={y - 14}
              width="28"
              height="28"
              className={
                last
                  ? "fill-brand"
                  : "fill-background stroke-foreground/30"
              }
            />
            {last ? (
              <path
                d={`M${x - 6} ${y}l4 4l8 -8`}
                className="fill-none stroke-background"
                strokeWidth="2"
              />
            ) : (
              <rect
                x={x - 3}
                y={y - 3}
                width="6"
                height="6"
                className={i === 1 ? "fill-brand" : "fill-foreground/60"}
              />
            )}
            <Label x={x} y={y + 44} className={last ? "fill-foreground" : "fill-muted"}>
              {label}
            </Label>
          </g>
        );
      })}
    </Frame>
  );
};

// 5. LinkedIn: a profile card whose key parts light up in turn, with visits
//    flowing in from the left
export const ProfileVisual = ({
  parts = ["Headline", "About", "Proof"],
  visits = "Profile visits",
  label = "A LinkedIn profile whose headline, about section and proof are tuned for the ideal customer",
}) => {
  const cx = 150; // card left
  const cw = 200; // card width
  const rowsY = [118, 152, 186];
  return (
    <Frame label={label}>
      {/* Visits flowing into the profile */}
      {[96, 120, 144].map((y, i) => (
        <g key={y}>
          <path d={`M40 ${y}H${cx - 8}`} className="fill-none stroke-foreground/10" />
          <path
            d={`M40 ${y}H${cx - 8}`}
            className="fill-none stroke-brand viz-flow"
            style={{ animationDelay: `${(-i * 0.8).toFixed(2)}s` }}
          />
        </g>
      ))}
      <Label x={40} y={176} anchor="start">{visits}</Label>

      {/* Card with banner and avatar */}
      <rect x={cx} y="24" width={cw} height="192" className="fill-background stroke-foreground/30" />
      <rect x={cx} y="24" width={cw} height="40" className="fill-foreground/5" />
      <rect x={cx + 16} y="44" width="36" height="36" className="fill-background stroke-foreground/30" />
      <rect x={cx + 30} y="58" width="8" height="8" className="fill-brand" />
      <rect x={cx + 64} y="72" width="70" height="4" className="fill-foreground/30" />
      <rect x={cx + 64} y="82" width="44" height="4" className="fill-foreground/15" />

      {/* Headline, about and proof: each lights up in turn */}
      {rowsY.map((y, i) => (
        <g key={y}>
          <rect
            x={cx + 16}
            y={y - 6}
            width={[150, 120, 96][i]}
            height="5"
            className="fill-brand viz-pulse"
            style={{ animationDelay: `${(-i * 1).toFixed(2)}s` }}
          />
          <rect x={cx + 16} y={y + 4} width={[110, 156, 130][i]} height="4" className="fill-foreground/15" />
          <path d={`M${cx + cw} ${y}H${cx + cw + 20}`} className="stroke-foreground/20" />
          <Label x={cx + cw + 28} y={y + 4} anchor="start">{parts[i]}</Label>
        </g>
      ))}
    </Frame>
  );
};

// 2b. Finding the right people: signal sources and lookalikes all feed
//     one list of people worth contacting
export const ListVisual = ({
  sources = ["Follow competitors", "Engage with posts", "Hiring for it", "Lookalikes"],
  list = "Your list",
  label = "People found through signals and lookalikes of your best customers, gathered into one list",
}) => {
  const ys = [56, 96, 136, 176];
  const dotX = 184;
  const boxX = 300;
  const boxY = 36;
  const boxW = 140;
  const rowY = (i) => boxY + 26 + i * 30;
  return (
    <Frame label={label}>
      {/* Sources */}
      {sources.map((s, i) => {
        const lookalike = i === sources.length - 1;
        return (
          <g key={s}>
            <Label x={40} y={ys[i] + 4} anchor="start" className={lookalike ? "fill-muted" : "fill-foreground"}>
              {s}
            </Label>
            <rect
              x={dotX - 4}
              y={ys[i] - 4}
              width="8"
              height="8"
              className={lookalike ? "fill-none stroke-foreground/40" : "fill-brand"}
            />
            {/* Into the list */}
            <path
              d={`M${dotX + 4} ${ys[i]}C${dotX + 60} ${ys[i]} ${boxX - 60} ${rowY(i + 0.5)} ${boxX} ${rowY(i + 0.5)}`}
              className="fill-none stroke-foreground/15"
            />
            <path
              d={`M${dotX + 4} ${ys[i]}C${dotX + 60} ${ys[i]} ${boxX - 60} ${rowY(i + 0.5)} ${boxX} ${rowY(i + 0.5)}`}
              className="fill-none stroke-brand viz-flow"
              style={{ animationDelay: `${(-i * 0.65).toFixed(2)}s` }}
            />
          </g>
        );
      })}

      {/* The list: one row per person */}
      <rect x={boxX} y={boxY} width={boxW} height={168} className="fill-background stroke-foreground/30" />
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <rect x={boxX + 14} y={rowY(i) - 6} width="12" height="12" className={i < 4 ? "fill-brand" : "fill-foreground/20"} />
          <rect x={boxX + 36} y={rowY(i) - 5} width={[64, 52, 72, 58, 46][i]} height="4" className="fill-foreground/40" />
          <rect x={boxX + 36} y={rowY(i) + 3} width={[44, 60, 38, 50, 56][i]} height="3" className="fill-foreground/15" />
        </g>
      ))}
      <Label x={boxX + boxW / 2} y={boxY + 192}>{list}</Label>
    </Frame>
  );
};

// 3b. Copy: an email with a real subject and a personalized opening on
//     top; below, two variant boxes. B replies better, so it's the
//     one selected
const Sans = ({ x, y, children, className = "fill-body", size = 13, weight = 400 }) => (
  <text x={x} y={y} className={`font-sans ${className}`} style={{ fontSize: size, fontWeight: weight }}>
    {children}
  </text>
);

export const CopyVisual = ({
  subject = "Subject",
  subjectText = "Your 3 open SDR roles",
  greeting = "Hi Dana,",
  personalText = "saw Northwind has three open SDR roles.",
  personal = "Personalized",
  variant = "Variant",
  rates = ["2.4%", "4.6%"],
  label = "An email with a personalized opening, tested as two variants; variant B replies better and is selected",
}) => {
  const x = 40;
  const w = 400;
  const gap = 16;
  const boxW = (w - gap) / 2;
  const by = 146;
  const bh = 56;
  const bx0 = x;
  return (
    <Frame label={label}>
      {/* Email */}
      <rect x={x} y={4} width={w} height={126} className="fill-background stroke-foreground/30" />
      <Label x={x + 16} y={32} anchor="start">{subject}</Label>
      <Sans x={x + 96} y={32} className="fill-foreground" weight={500}>{subjectText}</Sans>
      <path d={`M${x + 16} 46H${x + w - 16}`} className="stroke-foreground/10" />
      <Sans x={x + 16} y={70}>{greeting}</Sans>
      {/* Personalized part, highlighted */}
      <rect x={x + 12} y={82} width={w - 24} height="30" className="fill-brand/10" />
      <path d={`M${x + 12} 82V112`} className="stroke-brand" strokeWidth="2" />
      <Sans x={x + 20} y={102} className="fill-foreground">{personalText}</Sans>
      <Label x={x + w - 16} y={74} anchor="end" className="fill-brand">{personal}</Label>

      {/* Two variants */}
      {["A", "B"].map((name, i) => {
        const bx = bx0 + i * (boxW + gap);
        const on = i === 1;
        return (
          <g key={name}>
            <rect x={bx} y={by} width={boxW} height={bh} className={on ? "fill-brand/10 stroke-brand" : "fill-background stroke-foreground/30"} />
            <Label x={bx + 12} y={by + 19} anchor="start" className={on ? "fill-brand" : "fill-muted"}>
              {`${variant} ${name}`}
            </Label>
            <text x={bx + 12} y={by + 42} className={`font-mono ${on ? "fill-brand" : "fill-foreground/50"}`} style={{ fontSize: 18, fontWeight: 500 }}>
              {rates[i]}
            </text>
            {on && (
              <g>
                <rect x={bx + boxW - 26} y={by + 12} width="14" height="14" className="fill-brand" />
                <path d={`M${bx + boxW - 22.5} ${by + 19}l2.5 2.5l4.5 -4.5`} className="fill-none stroke-background" strokeWidth="1.8" />
              </g>
            )}
          </g>
        );
      })}
    </Frame>
  );
};

// 5. Meetings: a week of your calendar with booked calls in it, and a
//    feedback line underneath leading back to signals and copy
export const MeetingVisual = ({
  title = "Your calendar",
  days = ["Mon", "Tue", "Wed", "Thu", "Fri"],
  times = ["10:00", "12:00", "14:00", "16:00"],
  // [day, slot, name, company]
  calls = [
    [0, 0, "Dana Ruiz", "Northwind"],
    [1, 2, "Tom Becker", "Lumen"],
    [2, 1, "Sara Lind", "Brightline"],
    [3, 3, "Jonas Wolf", "Kestrel"],
    [4, 0, "Mia Chen", "Halcyon"],
  ],
  feedback = "Feedback to Signals & Copy",
  label = "A week of your calendar with booked sales calls; what's learned on them feeds back into signals and copy",
}) => {
  const x = 20;
  const w = 440;
  const gutter = 44;
  const colW = (w - gutter) / days.length;
  const top = 8;
  const headH = 28;
  const dayH = 22;
  const slotH = 36;
  const gridY = top + headH + dayH;
  const h = headH + dayH + slotH * times.length;
  return (
    <Frame label={label}>
      <rect x={x} y={top} width={w} height={h} className="fill-background stroke-foreground/30" />
      <rect x={x + 14} y={top + 10} width="8" height="8" className="fill-brand" />
      <Sans x={x + 30} y={top + 19} size={12} weight={600} className="fill-foreground">{title}</Sans>
      <path d={`M${x} ${top + headH}H${x + w}`} className="stroke-foreground/15" />

      {days.map((d, i) => (
        <Label key={d} x={x + gutter + i * colW + colW / 2} y={top + headH + 15} size={9}>{d}</Label>
      ))}
      <path d={`M${x} ${gridY}H${x + w}`} className="stroke-foreground/10" />
      {times.map((t, k) => (
        <g key={t}>
          <Label x={x + 10} y={gridY + k * slotH + 13} anchor="start" size={8.5}>{t}</Label>
          {k > 0 && <path d={`M${x + gutter} ${gridY + k * slotH}H${x + w}`} className="stroke-foreground/10" />}
        </g>
      ))}
      {days.map((_, i) => (
        <path key={i} d={`M${x + gutter + i * colW} ${gridY}V${top + h}`} className="stroke-foreground/10" />
      ))}

      {/* Booked calls */}
      {calls.map(([d, k, name, company]) => {
        const cx = x + gutter + d * colW + 3;
        const cy = gridY + k * slotH + 3;
        return (
          <g key={name}>
            <rect x={cx} y={cy} width={colW - 6} height={slotH - 6} className="fill-brand/10" />
            <path d={`M${cx} ${cy}V${cy + slotH - 6}`} className="stroke-brand" strokeWidth="2" />
            <Sans x={cx + 7} y={cy + 13} size={9.5} weight={600} className="fill-brand">{name}</Sans>
            <Sans x={cx + 7} y={cy + 25} size={9} className="fill-muted">{company}</Sans>
          </g>
        );
      })}

      {/* Feedback back into the system */}
      <path
        d={`M${x + w - 10} ${top + h}V${top + h + 18}H${x + 16}`}
        className="fill-none stroke-brand"
        strokeDasharray="4 4"
        strokeWidth="1.5"
      />
      <path d={`M${x + 22} ${top + h + 13}l-6 5l6 5`} className="fill-none stroke-brand" strokeWidth="1.5" />
      <rect x={x + w / 2 - 100} y={top + h + 10} width="200" height="16" className="fill-background" />
      <Label x={x + w / 2} y={top + h + 22} className="fill-brand" size={9.5}>{feedback}</Label>
    </Frame>
  );
};

// 3c. Infrastructure: separate sending domains, each with two inboxes
//     under it that do the sending. One domain ran into trouble and is
//     replaced, its inboxes paused
export const DomainsVisual = ({
  domains = ["getacme.com", "acmehq.com", "tryacme.com"],
  people = ["anna", "ben"],
  sending = "Sending",
  paused = "Paused",
  replaced = "Replaced",
  label = "Separate sending domains, each with two inboxes that send the emails",
}) => {
  const colW = 138;
  const gap = 12;
  const x0 = (W - (3 * colW + 2 * gap)) / 2;
  const dy = 22; // domain card top
  const dh = 40;
  const iy = [98, 156]; // inbox card tops
  const ih = 44;
  return (
    <Frame label={label}>
      {domains.map((d, i) => {
        const x = x0 + i * (colW + gap);
        const bad = false;
        const stem = x + 14;
        return (
          <g key={d} opacity={bad ? 0.9 : 1}>
            {/* Domain */}
            <rect
              x={x}
              y={dy}
              width={colW}
              height={dh}
              className={bad ? "fill-background" : "fill-background stroke-foreground/40"}
              stroke={bad ? CORAL : undefined}
              strokeDasharray={bad ? "4 3" : undefined}
            />
            <rect x={x + 12} y={dy + dh / 2 - 4} width="8" height="8" className={bad ? "" : "fill-brand"} fill={bad ? CORAL : undefined} />
            <Sans x={x + 28} y={dy + dh / 2 + 4.5} size={12} weight={500} className={bad ? "fill-muted line-through" : "fill-foreground"}>
              {d}
            </Sans>
            {bad && (
              <Label x={x + colW} y={dy - 8} anchor="end" className="fill-[#f96d57]" size={9}>{replaced}</Label>
            )}

            {/* Branches to its inboxes */}
            <path
              d={`M${stem} ${dy + dh}V${iy[1] + ih / 2}${iy.map((y) => `M${stem} ${y + ih / 2}H${x + 26}`).join("")}`}
              className="fill-none stroke-foreground/25"
            />

            {/* Inboxes */}
            {iy.map((y, k) => (
              <g key={y}>
                <rect x={x + 26} y={y} width={colW - 26} height={ih} className={bad ? "fill-background stroke-foreground/15" : "fill-background stroke-foreground/30"} />
                <Sans x={x + 35} y={y + 18} size={9.5} className={bad ? "fill-muted" : "fill-foreground"}>
                  {`${people[k]}@${d}`}
                </Sans>
                <rect x={x + 36} y={y + 27} width="6" height="6" className={bad ? "fill-foreground/20" : "fill-brand"} />
                <Label x={x + 48} y={y + 33} anchor="start" size={8.5} className={bad ? "fill-muted" : "fill-brand"}>
                  {bad ? paused : sending}
                </Label>
              </g>
            ))}
          </g>
        );
      })}
    </Frame>
  );
};

// One message in the reply thread
const ThreadMsg = ({ x, w, y, name, time, text, mine }) => (
  <g>
    <rect x={x} y={y} width={w} height={78} className={mine ? "fill-brand/10 stroke-brand" : "fill-background stroke-foreground/30"} />
    <rect x={x + 16} y={y + 20} width="8" height="8" className={mine ? "fill-brand" : "fill-foreground/30"} />
    <Sans x={x + 34} y={y + 29} className="fill-foreground" weight={600}>{name}</Sans>
    <Label x={x + w - 16} y={y + 28} anchor="end">{time}</Label>
    <Sans x={x + 34} y={y + 51}>{text[0]}</Sans>
    <Sans x={x + 34} y={y + 67}>{text[1]}</Sans>
  </g>
);

// 4b. Replies: a prospect's reply and our answer twelve minutes later
export const ThreadVisual = ({
  them = "Dana Ruiz",
  themTime = "09:12",
  themText = ["Sounds interesting. What would", "this look like for us?"],
  us = "You",
  usTime = "09:24",
  usText = ["Happy to walk you through it.", "Would Thursday at 2pm work?"],
  gapLabel = "Answered in 12 min",
  label = "A prospect replies and gets an answer twelve minutes later",
}) => {
  const x = 40;
  const w = 400;
  return (
    <Frame label={label}>
      <ThreadMsg x={x} w={w} y={6} name={them} time={themTime} text={themText} />
      {/* Time between the two */}
      <path d={`M${x + 20} 84V146`} className="stroke-foreground/25" strokeDasharray="3 4" />
      <rect x={x + 30} y={104} width="150" height="22" className="fill-background" />
      <Label x={x + 34} y={119} anchor="start" className="fill-brand">{gapLabel}</Label>
      <ThreadMsg x={x} w={w} y={146} name={us} time={usTime} text={usText} mine />
    </Frame>
  );
};
