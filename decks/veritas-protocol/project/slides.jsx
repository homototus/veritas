/* Veritas Protocol — slides */

const TYPE_SCALE = { display: 112, title: 64, subtitle: 44, body: 34, small: 28, micro: 24 };
const SPACING = {
  paddingTop: 100, paddingBottom: 80, paddingX: 120,
  titleGap: 52, itemGap: 28, blockGap: 64,
};

// ── Palettes ───────────────────────────────────────────────────────────────
const PALETTES = {
  paper: {
    name: "Paper — editorial white",
    bg: "#f4f1ea",       // warm paper
    panel: "#ebe6db",
    ink: "#1a1a17",
    mute: "#6b655a",
    rule: "#c9c2b3",
    accent: "#7a2e1f",   // oxblood
    accentSoft: "#b9988e",
    validator: "#2d4a3a",
    dispute: "#7a2e1f",
  },
  research: {
    name: "Research — graphite grid",
    bg: "#eceae4",
    panel: "#dedbd2",
    ink: "#17181a",
    mute: "#686a6d",
    rule: "#b9b6ac",
    accent: "#2b4aa3",
    accentSoft: "#a8b4d4",
    validator: "#2b4aa3",
    dispute: "#a23c2b",
  },
  ink: {
    name: "Ink — inverted research",
    bg: "#0f1012",
    panel: "#1a1c1f",
    ink: "#eae7df",
    mute: "#8a8982",
    rule: "#2b2e33",
    accent: "#d4a44c",
    accentSoft: "#6e5a2c",
    validator: "#7aa37a",
    dispute: "#c8704a",
  },
};

function usePalette() {
  const [name, setName] = React.useState(window.__TWEAKS__.palette || 'paper');
  React.useEffect(() => {
    const handler = (e) => {
      if (e.data && e.data.type === '__veritas_palette') setName(e.data.palette);
    };
    window.addEventListener('message', handler);
    return () => window.removeEventListener('message', handler);
  }, []);
  return PALETTES[name] || PALETTES.paper;
}

function useLayoutVariant() {
  const [v, setV] = React.useState(window.__TWEAKS__.layout || 'editorial');
  React.useEffect(() => {
    const handler = (e) => {
      if (e.data && e.data.type === '__veritas_layout') setV(e.data.layout);
    };
    window.addEventListener('message', handler);
    return () => window.removeEventListener('message', handler);
  }, []);
  return v;
}

function useProjectName() {
  const [n, setN] = React.useState(window.__TWEAKS__.projectName || 'Veritas Protocol');
  React.useEffect(() => {
    const handler = (e) => {
      if (e.data && e.data.type === '__veritas_name') setN(e.data.name);
    };
    window.addEventListener('message', handler);
    return () => window.removeEventListener('message', handler);
  }, []);
  return n;
}

// ── Reusable frame ─────────────────────────────────────────────────────────
function Slide({ children, palette, variant, number, chapter, title, noFrame }) {
  const p = palette;
  const bg = p.bg;
  return (
    <div style={{
      width:'100%', height:'100%', background: bg, color: p.ink,
      fontFamily: "'Source Serif 4', Georgia, serif",
      display:'flex', flexDirection:'column',
      position:'relative', overflow:'hidden',
    }}>
      {!noFrame && (
        <SlideHeader palette={p} variant={variant} number={number} chapter={chapter} />
      )}
      <div style={{flex:1, display:'flex', flexDirection:'column', minHeight:0}}>
        {children}
      </div>
      {!noFrame && <SlideFooter palette={p} variant={variant} />}
    </div>
  );
}

function SlideHeader({ palette, variant, number, chapter }) {
  const projectName = useProjectName();
  return (
    <div style={{
      display:'flex', justifyContent:'space-between', alignItems:'center',
      padding:`36px ${SPACING.paddingX}px 0`,
      fontFamily:"'JetBrains Mono', monospace",
      fontSize: TYPE_SCALE.micro,
      color: palette.mute,
      letterSpacing: '0.12em',
      textTransform:'uppercase',
    }}>
      <div style={{display:'flex', gap: 24}}>
        <span style={{color: palette.ink, fontWeight:500}}>{projectName}</span>
        <span>/</span>
        <span>{chapter || 'Vision & Roadmap'}</span>
      </div>
      <div style={{display:'flex', gap: 18, alignItems:'center'}}>
        <span>v0.1 · DRAFT</span>
        <span style={{opacity:0.4}}>·</span>
        <span>§ {String(number || 1).padStart(2,'0')}</span>
      </div>
    </div>
  );
}

function SlideFooter({ palette, variant }) {
  return (
    <div style={{
      display:'flex', justifyContent:'space-between', alignItems:'center',
      padding:`0 ${SPACING.paddingX}px 36px`,
      fontFamily:"'JetBrains Mono', monospace",
      fontSize: TYPE_SCALE.micro - 4,
      color: palette.mute,
      letterSpacing: '0.10em',
    }}>
      <span>— collaborative fact-checking working group</span>
      <span style={{opacity:0.6}}>fig. on page</span>
    </div>
  );
}

// ── Atoms ──────────────────────────────────────────────────────────────────
function Title({ children, palette, style }) {
  return (
    <h1 style={{
      margin: 0,
      fontFamily: "'Source Serif 4', Georgia, serif",
      fontSize: TYPE_SCALE.title,
      fontWeight: 400,
      lineHeight: 1.05,
      letterSpacing: '-0.01em',
      color: palette.ink,
      textWrap: 'balance',
      ...style,
    }}>{children}</h1>
  );
}

function Eyebrow({ children, palette }) {
  return (
    <div style={{
      fontFamily:"'JetBrains Mono', monospace",
      fontSize: TYPE_SCALE.micro,
      color: palette.accent,
      letterSpacing:'0.16em',
      textTransform:'uppercase',
      marginBottom: 24,
      fontWeight:500,
    }}>{children}</div>
  );
}

function Body({ children, palette, size = 'body', style }) {
  return (
    <p style={{
      margin: 0,
      fontSize: TYPE_SCALE[size],
      lineHeight: 1.35,
      color: palette.ink,
      textWrap:'pretty',
      ...style,
    }}>{children}</p>
  );
}

function Rule({ palette, style }) {
  return <div style={{height:1, background: palette.rule, width:'100%', ...style}}/>;
}

function Mono({ children, palette, size = 'small', style }) {
  return (
    <span style={{
      fontFamily:"'JetBrains Mono', monospace",
      fontSize: TYPE_SCALE[size],
      color: palette.ink,
      letterSpacing:'0.02em',
      ...style,
    }}>{children}</span>
  );
}

// ── Body container — obeys SPACING ─────────────────────────────────────────
function Stage({ children, palette, align = 'flex-start', style }) {
  return (
    <div style={{
      flex:1,
      padding: `${SPACING.paddingTop - 40}px ${SPACING.paddingX}px ${SPACING.paddingBottom - 40}px`,
      display:'flex', flexDirection:'column', justifyContent: align,
      minHeight: 0,
      ...style,
    }}>
      {children}
    </div>
  );
}

Object.assign(window, {
  TYPE_SCALE, SPACING, PALETTES,
  usePalette, useLayoutVariant, useProjectName,
  Slide, Title, Eyebrow, Body, Rule, Mono, Stage,
});
