// ─────────────────────────────────────────────────────────────────
// Veritas Protocol — shared slide primitives
// Technical whitepaper aesthetic. 1920×1080.
// ─────────────────────────────────────────────────────────────────

const TYPE_SCALE = {
  title:    64,   // slide titles
  subtitle: 44,   // section subtitles / lead-ins
  body:     34,   // normal slide body
  small:    28,   // notes, captions, metadata lines
  tiny:     22,   // diagram micro-labels only (>=22)
  mega:     180,  // big-number slides
};

const SPACING = {
  paddingTop:    100,
  paddingBottom: 80,
  paddingX:      120,
  titleGap:      52,
  itemGap:       28,
};

// Palettes — switched via Tweaks. Keys are semantic tokens.
const PALETTES = {
  paper: {
    name: "Paper",
    bg:    "#F5F2EB",
    panel: "#EDE8DD",
    ink:   "#17161A",
    sub:   "#57545C",
    rule:  "#C7C1B2",
    accent:"#B5391B",   // oxidized red
    accent2:"#2B3A4A",  // deep navy
    code:  "#1F1D22",
    codeBg:"#E7E1D2",
  },
  bauhaus: {
    name: "Bauhaus",
    bg:    "#FFFDF7",
    panel: "#F3EEDE",
    ink:   "#0E0E10",
    sub:   "#4A4A52",
    rule:  "#C5BFAE",
    accent:"#D23C20",
    accent2:"#1F3F8A",
    code:  "#0E0E10",
    codeBg:"#EEE7D2",
  },
  slate: {
    name: "Slate",
    bg:    "#0E1116",
    panel: "#171B22",
    ink:   "#E9E7E0",
    sub:   "#9A9A92",
    rule:  "#2A2F39",
    accent:"#E8A13A",
    accent2:"#7AA7C7",
    code:  "#E9E7E0",
    codeBg:"#1A1E26",
  },
};

const FONT_SETS = {
  classical: {
    name: "Classical",
    serif: `"Source Serif 4", "Source Serif Pro", "Iowan Old Style", "Palatino Linotype", Georgia, serif`,
    sans:  `"Söhne", "Neue Haas Grotesk Text Pro", "Helvetica Neue", Helvetica, Arial, sans-serif`,
    mono:  `"JetBrains Mono", "IBM Plex Mono", ui-monospace, Menlo, Consolas, monospace`,
  },
  editorial: {
    name: "Editorial",
    serif: `"Libre Caslon Text", "EB Garamond", Georgia, serif`,
    sans:  `"Work Sans", "Helvetica Neue", Arial, sans-serif`,
    mono:  `"IBM Plex Mono", ui-monospace, Menlo, monospace`,
  },
  technical: {
    name: "Technical",
    serif: `"Spectral", "Source Serif 4", Georgia, serif`,
    sans:  `"Inter Tight", "Söhne", "Helvetica Neue", Arial, sans-serif`,
    mono:  `"JetBrains Mono", ui-monospace, Menlo, monospace`,
  },
};

// Global palette/font resolver. Slides read from window.__VP.
const getTheme = () => {
  const t = (typeof window !== "undefined" && window.__VP) || {};
  const p = PALETTES[t.palette] || PALETTES.paper;
  const f = FONT_SETS[t.fonts] || FONT_SETS.classical;
  return { p, f, density: t.density || "comfortable" };
};

// ─────────────────────────────────────────────────────────────────
// Base slide chrome
// ─────────────────────────────────────────────────────────────────

function SlideFrame({ children, pad = true, style, bg }) {
  const { p, f } = getTheme();
  return (
    <div style={{
      width: "100%", height: "100%", boxSizing: "border-box",
      background: bg || p.bg, color: p.ink,
      fontFamily: f.serif,
      padding: pad
        ? `${SPACING.paddingTop}px ${SPACING.paddingX}px ${SPACING.paddingBottom}px`
        : 0,
      position: "relative",
      ...style,
    }}>
      {children}
    </div>
  );
}

function RunningHeader({ section, pageNo, pageTotal, docName = "Veritas Protocol · Technical Vision v0.3" }) {
  const { p, f } = getTheme();
  return (
    <div style={{
      position: "absolute", top: 40, left: SPACING.paddingX, right: SPACING.paddingX,
      display: "flex", justifyContent: "space-between", alignItems: "baseline",
      fontFamily: f.mono, fontSize: TYPE_SCALE.tiny, color: p.sub,
      letterSpacing: "0.04em", textTransform: "uppercase",
    }}>
      <span>{docName}</span>
      <span>{section}</span>
      <span>{String(pageNo).padStart(2, "0")} / {String(pageTotal).padStart(2, "0")}</span>
    </div>
  );
}

function SectionTag({ children }) {
  const { p, f } = getTheme();
  return (
    <div style={{
      fontFamily: f.mono, fontSize: TYPE_SCALE.small, color: p.accent,
      letterSpacing: "0.14em", textTransform: "uppercase",
      marginBottom: SPACING.itemGap,
    }}>
      {children}
    </div>
  );
}

function Title({ children, size = TYPE_SCALE.title }) {
  const { p, f } = getTheme();
  return (
    <h1 style={{
      fontFamily: f.serif, fontWeight: 400, fontSize: size, lineHeight: 1.08,
      color: p.ink, margin: 0, letterSpacing: "-0.015em",
      textWrap: "balance",
    }}>{children}</h1>
  );
}

function Body({ children, size = TYPE_SCALE.body, color, style }) {
  const { p, f } = getTheme();
  return (
    <p style={{
      fontFamily: f.serif, fontSize: size, lineHeight: 1.38,
      color: color || p.ink, margin: 0, textWrap: "pretty",
      ...style,
    }}>{children}</p>
  );
}

function Mono({ children, size = TYPE_SCALE.small, color, style }) {
  const { p, f } = getTheme();
  return (
    <span style={{
      fontFamily: f.mono, fontSize: size, color: color || p.sub,
      letterSpacing: "0.02em",
      ...style,
    }}>{children}</span>
  );
}

function Rule({ color, thickness = 1, style }) {
  const { p } = getTheme();
  return <div style={{ height: thickness, background: color || p.rule, ...style }} />;
}

Object.assign(window, {
  TYPE_SCALE, SPACING, PALETTES, FONT_SETS, getTheme,
  SlideFrame, RunningHeader, SectionTag, Title, Body, Mono, Rule,
});
