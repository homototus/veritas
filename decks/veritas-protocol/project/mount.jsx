/* Veritas Protocol — tweaks panel + mount */

function TweaksPanel({ visible, onClose }) {
  const [palette, setPalette] = React.useState(window.__TWEAKS__.palette || 'paper');
  const [layout, setLayout]   = React.useState(window.__TWEAKS__.layout  || 'editorial');
  const [name, setName]       = React.useState(window.__TWEAKS__.projectName || 'Veritas Protocol');

  const save = (patch) => {
    window.__TWEAKS__ = { ...window.__TWEAKS__, ...patch };
    try { localStorage.setItem('veritas-tweaks', JSON.stringify(window.__TWEAKS__)); } catch(e){}
    try { window.parent.postMessage({type: '__edit_mode_set_keys', edits: patch}, '*'); } catch(e){}
  };

  const changePal = (v) => {
    setPalette(v); save({palette: v});
    window.dispatchEvent(new MessageEvent('message', {data: {type:'__veritas_palette', palette: v}}));
  };
  const changeLayout = (v) => {
    setLayout(v); save({layout: v});
    window.dispatchEvent(new MessageEvent('message', {data: {type:'__veritas_layout', layout: v}}));
  };
  const changeName = (v) => {
    setName(v); save({projectName: v});
    window.dispatchEvent(new MessageEvent('message', {data: {type:'__veritas_name', name: v}}));
  };

  if (!visible) return null;

  return (
    <div style={{
      position:'fixed', bottom: 24, right: 24, width: 320,
      background:'#0f1012', color:'#eae7df', border:'1px solid #2b2e33',
      fontFamily:"'JetBrains Mono', ui-monospace, monospace", fontSize: 12,
      padding: 20, zIndex: 2147483647, borderRadius: 2,
      boxShadow: '0 20px 60px rgba(0,0,0,0.4)',
    }}>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom: 16}}>
        <div style={{letterSpacing:'0.14em', textTransform:'uppercase', color:'#d4a44c'}}>Tweaks</div>
        <button onClick={onClose} style={{background:'none', border:'none', color:'#8a8982', cursor:'pointer', fontFamily:'inherit', fontSize: 14}}>×</button>
      </div>

      <div style={{marginBottom: 18}}>
        <div style={{color:'#8a8982', marginBottom: 8, textTransform:'uppercase', letterSpacing:'0.1em', fontSize: 10}}>Palette</div>
        {Object.entries(PALETTES).map(([k, v]) => (
          <label key={k} style={{display:'flex', alignItems:'center', gap: 10, padding:'6px 0', cursor:'pointer'}}>
            <input type="radio" name="palette" checked={palette===k} onChange={() => changePal(k)} style={{accentColor:'#d4a44c'}}/>
            <span style={{display:'inline-flex', gap: 3}}>
              <span style={{width:10, height:10, background: v.bg, border:'1px solid #2b2e33'}}/>
              <span style={{width:10, height:10, background: v.ink, border:'1px solid #2b2e33'}}/>
              <span style={{width:10, height:10, background: v.accent, border:'1px solid #2b2e33'}}/>
            </span>
            <span>{v.name}</span>
          </label>
        ))}
      </div>

      <div style={{marginBottom: 18}}>
        <div style={{color:'#8a8982', marginBottom: 8, textTransform:'uppercase', letterSpacing:'0.1em', fontSize: 10}}>Layout variant</div>
        {[['editorial','Editorial · wide measure'],['compact','Compact · tighter grid']].map(([k, lbl]) => (
          <label key={k} style={{display:'flex', alignItems:'center', gap: 10, padding:'6px 0', cursor:'pointer'}}>
            <input type="radio" name="layout" checked={layout===k} onChange={() => changeLayout(k)} style={{accentColor:'#d4a44c'}}/>
            <span>{lbl}</span>
          </label>
        ))}
      </div>

      <div>
        <div style={{color:'#8a8982', marginBottom: 8, textTransform:'uppercase', letterSpacing:'0.1em', fontSize: 10}}>Project name</div>
        <input type="text" value={name} onChange={e => changeName(e.target.value)} style={{
          width:'100%', boxSizing:'border-box', background:'#1a1c1f', color:'#eae7df',
          border:'1px solid #2b2e33', padding:'8px 10px', fontFamily:'inherit', fontSize: 12,
        }}/>
      </div>
    </div>
  );
}

function App() {
  const [tweaksVisible, setTweaksVisible] = React.useState(false);

  React.useEffect(() => {
    const handler = (e) => {
      if (!e.data) return;
      if (e.data.type === '__activate_edit_mode')   setTweaksVisible(true);
      if (e.data.type === '__deactivate_edit_mode') setTweaksVisible(false);
    };
    window.addEventListener('message', handler);
    try { window.parent.postMessage({type: '__edit_mode_available'}, '*'); } catch(e){}
    return () => window.removeEventListener('message', handler);
  }, []);

  return <TweaksPanel visible={tweaksVisible} onClose={() => setTweaksVisible(false)}/>;
}

// Mount slides into <deck-stage>
(function mountSlides(){
  const stage = document.getElementById('stage');
  // Compose final order: original slides 1–14, insert 5 component slides,
  // then slides 15–20 (AI integration → call), then prior-art section at the end.
  const base = window.__slides || [];
  const comps = window.__componentSlides || [];
  const prior = window.__priorArtSlides || [];
  const slides = [
    ...base.slice(0, 14),   // cover → worked example
    ...comps,               // Part III · Components (5)
    ...base.slice(14),      // AI integration → call
    ...prior,               // Part VIII · Prior art (4)
  ];
  slides.forEach((Comp, i) => {
    const sec = document.createElement('section');
    sec.setAttribute('data-label', `${String(i+1).padStart(2,'0')} ${Comp.name || 'slide'}`);
    stage.appendChild(sec);
    ReactDOM.createRoot(sec).render(React.createElement(Comp));
  });

  // Tweaks app mounts to its own container
  const tweakRoot = document.createElement('div');
  document.body.appendChild(tweakRoot);
  ReactDOM.createRoot(tweakRoot).render(React.createElement(App));
})();
