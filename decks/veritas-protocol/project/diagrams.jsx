/* Veritas Protocol — slide diagrams */

function ProvenanceDiagram({ palette }) {
  const p = palette;
  return (
    <svg viewBox="0 0 700 460" style={{width:'100%', maxWidth: 700}}>
      <defs>
        <marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 0 L 10 5 L 0 10 z" fill={p.ink}/>
        </marker>
      </defs>
      {/* sources */}
      {[[40,40],[40,140],[40,240]].map(([x,y], i) => (
        <g key={i}>
          <rect x={x} y={y} width="180" height="64" fill="none" stroke={p.ink} strokeWidth="1"/>
          <text x={x+14} y={y+26} fontFamily="JetBrains Mono" fontSize="13" fill={p.ink}>source.{i+1}.pdf</text>
          <text x={x+14} y={y+46} fontFamily="JetBrains Mono" fontSize="11" fill={p.mute}>sha256:3f…</text>
        </g>
      ))}
      {/* intermediate */}
      <rect x="280" y="100" width="160" height="60" fill={p.panel} stroke={p.ink}/>
      <text x="292" y="128" fontFamily="JetBrains Mono" fontSize="13" fill={p.ink}>extract-1</text>
      <text x="292" y="146" fontFamily="JetBrains Mono" fontSize="11" fill={p.mute}>method: manual</text>
      <rect x="280" y="200" width="160" height="60" fill={p.panel} stroke={p.ink}/>
      <text x="292" y="228" fontFamily="JetBrains Mono" fontSize="13" fill={p.ink}>extract-2</text>
      <text x="292" y="246" fontFamily="JetBrains Mono" fontSize="11" fill={p.mute}>method: model</text>
      {/* claim */}
      <rect x="500" y="150" width="170" height="80" fill={p.accent} stroke={p.accent}/>
      <text x="514" y="182" fontFamily="Source Serif 4" fontSize="15" fontWeight="500" fill={p.bg}>claim 0x9a…c4</text>
      <text x="514" y="202" fontFamily="JetBrains Mono" fontSize="11" fill={p.bg} opacity="0.7">validators: 34</text>
      <text x="514" y="218" fontFamily="JetBrains Mono" fontSize="11" fill={p.bg} opacity="0.7">status: ✓ supported</text>
      {/* edges */}
      {[[220,72,280,124],[220,172,280,124],[220,272,280,228],[440,130,500,180],[440,230,500,200]].map(([x1,y1,x2,y2],i)=>(
        <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={p.ink} strokeWidth="1" markerEnd="url(#arr)"/>
      ))}
      <text x="40" y="370" fontFamily="JetBrains Mono" fontSize="12" fill={p.mute} letterSpacing="0.08em">
        FIG. — DAG OF SIGNED EDGES. ROOT SOURCES ⇾ DERIVATIONS ⇾ CLAIM.
      </text>
    </svg>
  );
}

function ValidatorDiagram({ palette }) {
  const p = palette;
  const cx = 330, cy = 220, r = 140;
  const nodes = Array.from({length:8}, (_, i) => {
    const a = (i / 8) * Math.PI * 2 - Math.PI/2;
    return { x: cx + Math.cos(a)*r, y: cy + Math.sin(a)*r, i };
  });
  const labels = ['univ.lib','news.desk','gov.stat','research.lab','archive.org','commons','peer.rev','audit.co'];
  return (
    <svg viewBox="0 0 660 440" style={{width:'100%', maxWidth: 660}}>
      <circle cx={cx} cy={cy} r="56" fill={p.ink}/>
      <text x={cx} y={cy-4} textAnchor="middle" fontFamily="Source Serif 4" fontSize="14" fontWeight="500" fill={p.bg}>claim</text>
      <text x={cx} y={cy+14} textAnchor="middle" fontFamily="JetBrains Mono" fontSize="10" fill={p.bg} opacity="0.6">0x9a3f…</text>
      {nodes.map((n,i) => (
        <line key={`e${i}`} x1={cx} y1={cy} x2={n.x} y2={n.y} stroke={p.rule} strokeWidth="1"/>
      ))}
      {/* cross-checks */}
      {nodes.map((n,i) => {
        const m = nodes[(i+2) % 8];
        return <line key={`c${i}`} x1={n.x} y1={n.y} x2={m.x} y2={m.y} stroke={p.accent} strokeWidth="0.6" opacity="0.4" strokeDasharray="3 3"/>;
      })}
      {nodes.map((n,i) => (
        <g key={`n${i}`}>
          <circle cx={n.x} cy={n.y} r="26" fill={p.bg} stroke={p.ink} strokeWidth="1.5"/>
          <text x={n.x} y={n.y+4} textAnchor="middle" fontFamily="JetBrains Mono" fontSize="10" fill={p.ink}>{labels[i]}</text>
        </g>
      ))}
      <text x="20" y="420" fontFamily="JetBrains Mono" fontSize="12" fill={p.mute} letterSpacing="0.08em">
        FIG. — VALIDATOR TOPOLOGY. GREY LINES: SIGNATURES. DASHED: CROSS-CHECKS.
      </text>
    </svg>
  );
}

function CascadeDiagram({ palette }) {
  const p = palette;
  return (
    <svg viewBox="0 0 1680 240" style={{width:'100%'}}>
      {/* source node — falls */}
      <rect x="20" y="80" width="180" height="80" fill={p.dispute} stroke={p.dispute}/>
      <text x="110" y="118" textAnchor="middle" fontFamily="Source Serif 4" fontSize="16" fontWeight="500" fill={p.bg}>retracted</text>
      <text x="110" y="140" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="11" fill={p.bg} opacity="0.8">source 0x2a…</text>
      {/* first wave */}
      {[[260,40],[260,100],[260,160]].map(([x,y], i) => (
        <g key={i}>
          <rect x={x} y={y} width="140" height="60" fill={p.panel} stroke={p.accent} strokeWidth="1.5" strokeDasharray="4 3"/>
          <text x={x+70} y={y+28} textAnchor="middle" fontFamily="JetBrains Mono" fontSize="12" fill={p.accent}>re-evaluating</text>
          <text x={x+70} y={y+46} textAnchor="middle" fontFamily="JetBrains Mono" fontSize="11" fill={p.mute}>dep.{i+1}</text>
          <line x1="200" y1="120" x2={x} y2={y+30} stroke={p.accent} strokeWidth="1"/>
        </g>
      ))}
      {/* second wave */}
      {[[460,20],[460,80],[460,140],[460,200]].map(([x,y], i) => (
        <g key={i}>
          <rect x={x} y={y} width="130" height="44" fill={p.bg} stroke={p.rule} strokeWidth="1"/>
          <text x={x+65} y={y+28} textAnchor="middle" fontFamily="JetBrains Mono" fontSize="11" fill={p.ink}>transitive.{i+1}</text>
          <line x1="400" y1={60 + i*30} x2={x} y2={y+22} stroke={p.rule} strokeWidth="0.8"/>
        </g>
      ))}
      {/* arrow */}
      <line x1="610" y1="120" x2="720" y2="120" stroke={p.ink} strokeWidth="1" markerEnd="url(#arr2)"/>
      <defs>
        <marker id="arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 0 L 10 5 L 0 10 z" fill={p.ink}/>
        </marker>
      </defs>
      {/* notification cloud */}
      <rect x="740" y="70" width="280" height="100" fill={p.ink}/>
      <text x="760" y="100" fontFamily="Source Serif 4" fontSize="16" fontWeight="500" fill={p.bg}>push notification</text>
      <text x="760" y="124" fontFamily="JetBrains Mono" fontSize="11" fill={p.bg} opacity="0.7">to every cached client</text>
      <text x="760" y="142" fontFamily="JetBrains Mono" fontSize="11" fill={p.bg} opacity="0.7">to every downstream agent</text>
      <text x="760" y="160" fontFamily="JetBrains Mono" fontSize="11" fill={p.bg} opacity="0.7">propagation latency: ~seconds</text>
      {/* clients */}
      {[[1080,40],[1080,100],[1080,160]].map(([x,y], i) => (
        <g key={i}>
          <rect x={x} y={y} width="120" height="40" fill={p.bg} stroke={p.ink}/>
          <text x={x+60} y={y+26} textAnchor="middle" fontFamily="JetBrains Mono" fontSize="11" fill={p.ink}>{['llm.agent','browser','reader'][i]}</text>
          <line x1="1020" y1="120" x2={x} y2={y+20} stroke={p.ink} strokeWidth="0.8" strokeDasharray="2 3"/>
        </g>
      ))}
      <text x="1240" y="124" fontFamily="Source Serif 4" fontStyle="italic" fontSize="18" fill={p.mute}>
        …the graph updates itself.
      </text>
    </svg>
  );
}

function DomainsMatrix({ palette }) {
  const p = palette;
  const domains = ['scientific','legal','regional.ES','religious.X','community.A'];
  const claims = ['claim α','claim β','claim γ','claim δ'];
  const grid = [
    ['T','T','C','U','C'],
    ['T','C','F','T','T'],
    ['F','T','T','C','T'],
    ['C','C','T','T','F'],
  ];
  const colorFor = v => ({
    T: palette.validator, F: palette.dispute, C: palette.accent, U: palette.mute,
  }[v]);
  return (
    <div style={{
      fontFamily:"'JetBrains Mono', monospace",
      background: p.panel, border:`1px solid ${p.rule}`, padding: 24,
    }}>
      <div style={{display:'grid', gridTemplateColumns:`110px repeat(${domains.length}, 1fr)`, gap: 8, marginBottom: 12}}>
        <div></div>
        {domains.map(d => (
          <div key={d} style={{fontSize: 14, color: p.mute, textAlign:'center', letterSpacing:'0.06em'}}>{d}</div>
        ))}
      </div>
      {grid.map((row, i) => (
        <div key={i} style={{display:'grid', gridTemplateColumns:`110px repeat(${domains.length}, 1fr)`, gap: 8, marginBottom: 8}}>
          <div style={{fontSize: 16, color: p.ink, alignSelf:'center'}}>{claims[i]}</div>
          {row.map((v, j) => (
            <div key={j} style={{
              textAlign:'center', padding:'18px 0', background: colorFor(v), color: p.bg,
              fontSize: 22, fontWeight: 500,
            }}>{v}</div>
          ))}
        </div>
      ))}
      <div style={{display:'flex', gap: 18, marginTop: 16, fontSize: 13, color: p.mute}}>
        <span>T verified</span><span>F falsified</span><span>C contested</span><span>U unknown</span>
      </div>
    </div>
  );
}

function ArchitectureDiagram({ palette }) {
  const p = palette;
  const layer = (title, items, color) => (
    <div style={{border:`1px solid ${p.rule}`, background: color || p.bg, padding:'24px 28px', marginBottom: 16}}>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'baseline', marginBottom: 14}}>
        <div style={{fontSize: TYPE_SCALE.subtitle - 6, fontWeight:500, color: p.ink}}>{title}</div>
        <Mono palette={p} size="micro" style={{color: p.mute, letterSpacing:'0.1em', textTransform:'uppercase'}}>layer</Mono>
      </div>
      <div style={{display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gap: 16}}>
        {items.map((it, i) => (
          <div key={i} style={{padding:'10px 14px', border:`1px dashed ${p.rule}`, fontFamily:"'JetBrains Mono', monospace", fontSize: 18, color: p.ink}}>
            {it}
          </div>
        ))}
      </div>
    </div>
  );
  return (
    <div>
      {layer('Client surface', ['browser','llm.agent','newsroom.tool','research.ui'])}
      {layer('Validator network + consensus domains', ['scientific','legal','regional','community'], p.panel)}
      {layer('Ledger · provenance DAG · cryptographic state', ['claims','sources','signatures','disputes'])}
      <Mono palette={p} size="micro" style={{color: p.mute, marginTop: 8, letterSpacing:'0.08em'}}>
        Every layer is open. Every transition is signed. Every read is scoped to a declared domain.
      </Mono>
    </div>
  );
}

function TruthTensorDiagram({ palette }) {
  const p = palette;
  // isometric grid of colored dots representing claim × domain × time
  const claims = 5, domains = 5;
  const colors = [p.validator, p.dispute, p.accent, p.mute, p.validator, p.accent, p.validator, p.validator, p.dispute, p.accent];
  return (
    <svg viewBox="0 0 560 420" style={{width:'100%', maxWidth: 560}}>
      {/* back plane - domains vs claims */}
      {Array.from({length: claims}).map((_, ci) => (
        Array.from({length: domains}).map((_, di) => {
          const x = 60 + di * 60 + ci * 20;
          const y = 80 + ci * 50 - di * 8;
          const c = colors[(ci*domains+di) % colors.length];
          return <circle key={`${ci}-${di}`} cx={x} cy={y} r="10" fill={c} opacity="0.9"/>;
        })
      ))}
      {/* axes */}
      <line x1="40" y1="360" x2="440" y2="360" stroke={p.ink} strokeWidth="1"/>
      <line x1="40" y1="360" x2="40" y2="40" stroke={p.ink} strokeWidth="1"/>
      <line x1="40" y1="360" x2="240" y2="280" stroke={p.ink} strokeWidth="1"/>
      <text x="220" y="390" fontFamily="JetBrains Mono" fontSize="13" fill={p.mute} letterSpacing="0.08em">CONSENSUS DOMAINS →</text>
      <text x="20" y="60" fontFamily="JetBrains Mono" fontSize="13" fill={p.mute} letterSpacing="0.08em" transform="rotate(-90 20 60)">CLAIMS ↑</text>
      <text x="250" y="280" fontFamily="JetBrains Mono" fontSize="13" fill={p.mute} letterSpacing="0.08em">TIME ↘</text>
    </svg>
  );
}

function AIFlowDiagram({ palette }) {
  const p = palette;
  const box = (x, y, w, h, label, sub, fill) => (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={fill || p.bg} stroke={p.ink} strokeWidth="1"/>
      <text x={x+16} y={y+28} fontFamily="Source Serif 4" fontSize="16" fontWeight="500" fill={fill === p.ink ? p.bg : p.ink}>{label}</text>
      <text x={x+16} y={y+50} fontFamily="JetBrains Mono" fontSize="11" fill={fill === p.ink ? p.bg : p.mute} opacity={fill === p.ink ? 0.7 : 1}>{sub}</text>
    </g>
  );
  return (
    <svg viewBox="0 0 720 460" style={{width:'100%'}}>
      <defs>
        <marker id="arr3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 0 L 10 5 L 0 10 z" fill={p.ink}/>
        </marker>
      </defs>
      {box(20, 30, 200, 70, 'user prompt', 'domain: declared', p.panel)}
      {box(20, 140, 200, 70, 'llm · generate', 'draft answer', p.bg)}
      {box(260, 140, 200, 70, 'extract claims', 'candidate atoms', p.bg)}
      {box(500, 140, 200, 70, 'veritas.check()', 'domain-scoped query', p.accent)}
      {box(260, 260, 200, 70, 'filter / qualify', 'suppress · surface · attribute', p.bg)}
      {box(20, 380, 680, 50, 'emit grounded answer → back to user', '', p.ink)}
      {/* arrows */}
      {[[120,100,120,140],[220,175,260,175],[460,175,500,175],[600,210,360,260],[360,330,360,380]].map(([x1,y1,x2,y2],i)=>(
        <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={p.ink} strokeWidth="1" markerEnd="url(#arr3)"/>
      ))}
    </svg>
  );
}

function MultiDimDBDiagram({ palette }) {
  const p = palette;
  const row = (y, label, sub) => (
    <g>
      <rect x="20" y={y} width="180" height="52" fill={p.panel} stroke={p.rule}/>
      <text x="34" y={y+22} fontFamily="JetBrains Mono" fontSize="13" fill={p.ink}>{label}</text>
      <text x="34" y={y+40} fontFamily="JetBrains Mono" fontSize="11" fill={p.mute}>{sub}</text>
    </g>
  );
  return (
    <svg viewBox="0 0 720 380" style={{width:'100%'}}>
      {row(20, 'claims', 'content-addressed')}
      {row(92, 'sources', 'primary evidence')}
      {row(164, 'judgments', 'per-domain verdicts')}
      {row(236, 'disputes', 'open / resolved')}
      <rect x="260" y="40" width="200" height="260" fill="none" stroke={p.ink} strokeWidth="1.5"/>
      <text x="360" y="32" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="13" fill={p.mute} letterSpacing="0.08em">INDEX · α × β × γ</text>
      <text x="274" y="170" fontFamily="Source Serif 4" fontSize="16" fontWeight="500" fill={p.ink}>tensor store</text>
      <text x="274" y="192" fontFamily="JetBrains Mono" fontSize="11" fill={p.mute}>sparse · versioned</text>
      <text x="274" y="208" fontFamily="JetBrains Mono" fontSize="11" fill={p.mute}>CRDT merge</text>
      {[68, 118, 190, 262].map((y, i) => (
        <line key={i} x1="200" y1={y} x2="260" y2={i < 2 ? 100 : 220} stroke={p.ink} strokeWidth="1" markerEnd="url(#arr)"/>
      ))}
      <rect x="520" y="110" width="180" height="120" fill={p.accent}/>
      <text x="610" y="150" textAnchor="middle" fontFamily="Source Serif 4" fontSize="16" fontWeight="500" fill={p.bg}>query</text>
      <text x="610" y="174" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="11" fill={p.bg} opacity="0.8">resolve(claim, domain, t)</text>
      <text x="610" y="194" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="11" fill={p.bg} opacity="0.8">→ ⟨status, confidence⟩</text>
      <line x1="460" y1="170" x2="520" y2="170" stroke={p.ink} strokeWidth="1" markerEnd="url(#arr)"/>
      <text x="20" y="360" fontFamily="JetBrains Mono" fontSize="12" fill={p.mute} letterSpacing="0.08em">FIG. — MULTIDIMENSIONAL STORE. SPARSE TENSOR OVER (CLAIM, DOMAIN, TIME).</text>
    </svg>
  );
}

function P2PDiagram({ palette }) {
  const p = palette;
  const nodes = Array.from({length: 12}, (_, i) => {
    const a = (i / 12) * Math.PI * 2;
    return { x: 330 + Math.cos(a) * 140, y: 190 + Math.sin(a) * 140 };
  });
  return (
    <svg viewBox="0 0 680 400" style={{width:'100%'}}>
      {nodes.map((n, i) => {
        const m = nodes[(i+3) % 12];
        return <line key={`a${i}`} x1={n.x} y1={n.y} x2={m.x} y2={m.y} stroke={p.rule} strokeWidth="0.8"/>;
      })}
      {nodes.map((n, i) => {
        const m = nodes[(i+1) % 12];
        return <line key={`b${i}`} x1={n.x} y1={n.y} x2={m.x} y2={m.y} stroke={p.accent} strokeWidth="1.2" opacity="0.85"/>;
      })}
      {nodes.map((n, i) => (
        <g key={`n${i}`}>
          <circle cx={n.x} cy={n.y} r="14" fill={i === 0 ? p.dispute : p.bg} stroke={p.ink} strokeWidth="1.2"/>
          {i === 0 && <circle cx={n.x} cy={n.y} r="26" fill="none" stroke={p.dispute} strokeWidth="1" opacity="0.4"/>}
        </g>
      ))}
      <text x={nodes[0].x + 28} y={nodes[0].y + 4} fontFamily="JetBrains Mono" fontSize="12" fill={p.dispute}>falsification event</text>
      <text x="20" y="380" fontFamily="JetBrains Mono" fontSize="12" fill={p.mute} letterSpacing="0.08em">FIG. — P2P GOSSIP. LOG(N) HOPS TO FULL NETWORK; NO CENTRAL RELAY.</text>
    </svg>
  );
}

function ImpactBars({ palette }) {
  const p = palette;
  const rows = [
    ['Hallucination rate', 'projected reduction on grounded tasks', 62, '−', p.dispute],
    ['Token consumption per user', 'fewer self-corrections and reprompts', 34, '−', p.accent],
    ['Retrieval-augmented inference cost', 'structured targets, smaller payloads', 41, '−', p.validator],
  ];
  return (
    <div>
      {rows.map(([label, sub, pct, sign, col], i) => (
        <div key={i} style={{display:'grid', gridTemplateColumns:'360px 80px 1fr 120px', gap: 24,
          alignItems:'center', padding:'24px 0', borderBottom:`1px solid ${p.rule}`}}>
          <div>
            <div style={{fontSize: TYPE_SCALE.small, fontWeight:500, color: p.ink}}>{label}</div>
            <Mono palette={p} size="micro" style={{color: p.mute, marginTop: 6, display:'block'}}>{sub}</Mono>
          </div>
          <div style={{fontFamily:"'Source Serif 4', serif", fontSize: 56, lineHeight:1, color: col, letterSpacing:'-0.02em'}}>
            {sign}{pct}%
          </div>
          <div style={{height: 18, background: p.panel, border:`1px solid ${p.rule}`, position:'relative'}}>
            <div style={{position:'absolute', right:0, top:0, bottom:0, width:`${pct}%`, background: col, opacity: 0.85}}/>
          </div>
          <Mono palette={p} size="micro" style={{color: p.mute, textAlign:'right'}}>projection</Mono>
        </div>
      ))}
    </div>
  );
}

Object.assign(window, {
  ProvenanceDiagram, ValidatorDiagram, CascadeDiagram, DomainsMatrix,
  ArchitectureDiagram, TruthTensorDiagram, AIFlowDiagram, ImpactBars,
  MultiDimDBDiagram, P2PDiagram,
});
