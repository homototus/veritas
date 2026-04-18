/* Veritas Protocol — slide content */

function SCover() {
  const palette = usePalette();
  const projectName = useProjectName();
  return (
    <div style={{width:'100%', height:'100%', background: palette.bg, color: palette.ink,
      fontFamily:"'Source Serif 4', Georgia, serif", display:'flex', flexDirection:'column',
      padding:`${SPACING.paddingTop}px ${SPACING.paddingX}px ${SPACING.paddingBottom}px`}}>
      <div style={{display:'flex', justifyContent:'space-between',
        fontFamily:"'JetBrains Mono', monospace", fontSize: TYPE_SCALE.micro,
        color: palette.mute, letterSpacing:'0.12em', textTransform:'uppercase'}}>
        <span>Working paper · v0.1</span>
        <span>Vision &amp; roadmap</span>
      </div>
      <div style={{flex:1, display:'flex', flexDirection:'column', justifyContent:'center'}}>
        <Mono palette={palette} size="small" style={{color: palette.accent, letterSpacing:'0.18em', textTransform:'uppercase', marginBottom: 40, fontWeight:500}}>
          § A proposal
        </Mono>
        <h1 style={{margin:0, fontSize: TYPE_SCALE.display, fontWeight:400, lineHeight:0.98,
          letterSpacing:'-0.02em', color: palette.ink, textWrap:'balance'}}>
          {projectName}
        </h1>
        <div style={{marginTop: 44, fontSize: TYPE_SCALE.subtitle, lineHeight:1.2,
          color: palette.mute, fontStyle:'italic', maxWidth: 1500}}>
          A protocol for collaborative, distributed, relative-truth fact-checking — and a substrate for the next generation of the web.
        </div>
      </div>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-end',
        fontFamily:"'JetBrains Mono', monospace", fontSize: TYPE_SCALE.micro,
        color: palette.mute, letterSpacing:'0.10em'}}>
        <div>
          <div style={{color: palette.ink, fontWeight:500, marginBottom:6}}>Collaborative Fact-Checking Working Group</div>
          <div>Draft circulated for review — do not redistribute</div>
        </div>
        <div style={{textAlign:'right'}}>
          <div>§ 20 sections</div>
          <div>fig. 01 / 20</div>
        </div>
      </div>
    </div>
  );
}

function SAbstract() {
  const palette = usePalette();
  return (
    <Slide palette={palette} number={2} chapter="Abstract">
      <Stage palette={palette}>
        <Eyebrow palette={palette}>Abstract</Eyebrow>
        <Title palette={palette} style={{maxWidth: 1500, marginBottom: SPACING.blockGap}}>
          Fact-checking as native web infrastructure.
        </Title>
        <div style={{display:'grid', gridTemplateColumns:'140px 1fr', columnGap: 48, rowGap: 28, maxWidth: 1600}}>
          {[
            ['§ 01', 'A blockchain-backed ledger of claims, sources, and judgments — maintained by a network of cross-checking validator servers.'],
            ['§ 02', 'When any claim is falsified, the update cascades to every dependent claim and pushes to every cached client.'],
            ['§ 03', 'Truth is scoped to named consensus domains — a claim may be verified in one, disputed in another, without collapsing the distinction.'],
            ['§ 04', 'AI systems query the protocol to ground their outputs — reducing hallucination, token consumption, and the societal cost of maintaining parallel truth models.'],
          ].map(([k, t]) => (
            <React.Fragment key={k}>
              <Mono palette={palette} size="small" style={{color: palette.accent, fontWeight:500, paddingTop:6}}>{k}</Mono>
              <Body palette={palette} size="body">{t}</Body>
            </React.Fragment>
          ))}
        </div>
      </Stage>
    </Slide>
  );
}

function SProblem() {
  const palette = usePalette();
  return (
    <Slide palette={palette} number={3} chapter="Part I · The problem">
      <Stage palette={palette}>
        <Eyebrow palette={palette}>Part I — Problem statement</Eyebrow>
        <Title palette={palette} style={{maxWidth: 1600, fontSize: 84, lineHeight:1.02, marginBottom: SPACING.blockGap}}>
          The supply chain of facts on the open web is collapsing.
        </Title>
        <div style={{display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap: 56, maxWidth: 1700}}>
          {[
            ['Generation outpaces review.', 'Models produce text faster than any human process can verify. Review backlogs grow monotonically.'],
            ['Training data is self-poisoning.', 'Frontier models now train on corpora that are themselves partly machine-generated. Errors compound across generations.'],
            ['Provenance is not preserved.', 'Claims travel the web stripped of their sources. A URL is not a citation; a citation is not evidence.'],
          ].map(([h, t]) => (
            <div key={h}>
              <div style={{width: 40, height: 2, background: palette.accent, marginBottom: 22}}/>
              <div style={{fontSize: TYPE_SCALE.subtitle - 4, fontWeight: 500, lineHeight: 1.15, marginBottom: 20, color: palette.ink}}>{h}</div>
              <Body palette={palette} size="small" style={{color: palette.mute, lineHeight:1.4}}>{t}</Body>
            </div>
          ))}
        </div>
      </Stage>
    </Slide>
  );
}

function SNumbers() {
  const palette = usePalette();
  const stats = [
    { big: '10–30%', label: 'Hallucination rate', note: 'of contemporary LLM outputs on open-ended factual tasks, per published benchmarks. Higher on niche or recent topics.' },
    { big: '> 50%', label: 'AI-authored share', note: 'of newly-indexed web pages by some crawl estimates — up from negligible in 2022.' },
    { big: '2.3×', label: 'Verification backlog', note: 'growth rate reported by independent fact-checking organizations, outpacing their verification capacity.' },
  ];
  return (
    <Slide palette={palette} number={4} chapter="Part I · The problem">
      <Stage palette={palette}>
        <Eyebrow palette={palette}>Fig. 01 — AI slop, in numbers</Eyebrow>
        <Title palette={palette} style={{maxWidth: 1600, marginBottom: SPACING.blockGap - 8}}>
          Three indicators, all pointing the same way.
        </Title>
        <div style={{display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap: 0, borderTop:`1px solid ${palette.rule}`, borderBottom:`1px solid ${palette.rule}`}}>
          {stats.map((s, i) => (
            <div key={i} style={{padding:'40px 36px', borderRight: i < 2 ? `1px solid ${palette.rule}` : 'none',
              display:'flex', flexDirection:'column', gap: 18}}>
              <div style={{fontSize: 120, fontWeight: 400, lineHeight: 1, letterSpacing:'-0.04em',
                color: palette.ink, fontFamily:"'Source Serif 4', Georgia, serif"}}>{s.big}</div>
              <Mono palette={palette} size="small" style={{color: palette.accent, letterSpacing:'0.08em', textTransform:'uppercase'}}>{s.label}</Mono>
              <Body palette={palette} size="small" style={{color: palette.mute, lineHeight:1.4}}>{s.note}</Body>
            </div>
          ))}
        </div>
        <Mono palette={palette} size="micro" style={{color: palette.mute, marginTop: 28, letterSpacing:'0.08em'}}>
          Figures are directional and drawn from public reporting. Precise methodology — working paper, appendix A.
        </Mono>
      </Stage>
    </Slide>
  );
}

function STax() {
  const palette = usePalette();
  return (
    <Slide palette={palette} number={5} chapter="Part I · The problem">
      <Stage palette={palette}>
        <Eyebrow palette={palette}>Fig. 02 — Compute accounting</Eyebrow>
        <Title palette={palette} style={{maxWidth: 1500, marginBottom: SPACING.blockGap}}>
          We pay for hallucinations twice.
        </Title>
        <div style={{display:'flex', gap: 32, alignItems:'stretch'}}>
          <div style={{flex:1, padding:'36px 36px', background: palette.panel, border:`1px solid ${palette.rule}`}}>
            <Mono palette={palette} size="micro" style={{color: palette.mute, letterSpacing:'0.14em', textTransform:'uppercase'}}>01 · Production</Mono>
            <div style={{fontSize: TYPE_SCALE.subtitle - 4, fontWeight:500, marginTop: 18, marginBottom: 16, lineHeight:1.1}}>Generation cost</div>
            <Body palette={palette} size="small" style={{color: palette.mute, lineHeight:1.4, fontSize: 24}}>
              Tokens spent producing confident text, some of which is wrong. Retrieval stacks pay again to fetch grounding that may also be wrong.
            </Body>
          </div>
          <div style={{alignSelf:'center', fontFamily:"'JetBrains Mono', monospace", fontSize: 40, color: palette.accent, fontWeight:500}}>+</div>
          <div style={{flex:1, padding:'36px 36px', background: palette.panel, border:`1px solid ${palette.rule}`}}>
            <Mono palette={palette} size="micro" style={{color: palette.mute, letterSpacing:'0.14em', textTransform:'uppercase'}}>02 · Remediation</Mono>
            <div style={{fontSize: TYPE_SCALE.subtitle - 4, fontWeight:500, marginTop: 18, marginBottom: 16, lineHeight:1.1}}>Self-correction cost</div>
            <Body palette={palette} size="small" style={{color: palette.mute, lineHeight:1.4, fontSize: 24}}>
              Tokens spent detecting, reconsidering, reprompting. Users re-ask. Downstream agents chain errors, then spend more compute auditing them.
            </Body>
          </div>
          <div style={{alignSelf:'center', fontFamily:"'JetBrains Mono', monospace", fontSize: 40, color: palette.accent, fontWeight:500}}>=</div>
          <div style={{flex:1, padding:'36px 36px', background: palette.ink, color: palette.bg, border:`1px solid ${palette.ink}`, display:'flex', flexDirection:'column'}}>
            <Mono palette={palette} size="micro" style={{color: palette.bg, opacity:0.6, letterSpacing:'0.14em', textTransform:'uppercase'}}>Systemic tax</Mono>
            <div style={{fontSize: TYPE_SCALE.subtitle - 4, fontWeight:500, marginTop: 18, marginBottom: 20, lineHeight:1.1, color: palette.bg}}>Hidden overhead.</div>
            <Body palette={palette} size="small" style={{color: palette.bg, opacity:0.7, lineHeight:1.4, fontSize: 24, margin: 0}}>
              Not a rounding error — a structural cost, paid in energy, latency, and attention.
            </Body>
          </div>
        </div>
      </Stage>
    </Slide>
  );
}

function SCentral() {
  const palette = usePalette();
  const rows = [
    ['Scale', 'Institutional review operates in weeks. Generation operates in milliseconds. The gap is six orders of magnitude.'],
    ['Brittleness', 'A single editorial line becomes a single point of capture — political, commercial, or adversarial.'],
    ['Universality', 'Centralization assumes one correct answer per claim. Policy, historiography, contested science, culture — these domains do not obey that assumption.'],
  ];
  return (
    <Slide palette={palette} number={6} chapter="Part I · The problem">
      <Stage palette={palette}>
        <Eyebrow palette={palette}>Why the obvious answer is not the answer</Eyebrow>
        <Title palette={palette} style={{maxWidth: 1500, marginBottom: SPACING.blockGap}}>
          Centralized fact-checking fails on three structural axes.
        </Title>
        <div style={{display:'flex', flexDirection:'column', borderTop:`1px solid ${palette.rule}`}}>
          {rows.map(([h, t], i) => (
            <div key={h} style={{display:'grid', gridTemplateColumns:'280px 1fr 100px',
              padding:'32px 0', borderBottom:`1px solid ${palette.rule}`, alignItems:'baseline'}}>
              <div style={{fontSize: TYPE_SCALE.subtitle, fontWeight:500, color: palette.ink, lineHeight:1.1}}>{h}</div>
              <Body palette={palette} size="body" style={{color: palette.mute, maxWidth: 1100}}>{t}</Body>
              <Mono palette={palette} size="small" style={{color: palette.accent, textAlign:'right'}}>§ 06.{i+1}</Mono>
            </div>
          ))}
        </div>
      </Stage>
    </Slide>
  );
}

function SProposalSection() {
  const palette = usePalette();
  // Section dividers: always dark, regardless of palette (consistent rhythm)
  const sectionBg = '#101114';
  const sectionFg = '#eae7df';
  return (
    <div style={{width:'100%', height:'100%', background: sectionBg, color: sectionFg,
      fontFamily:"'Source Serif 4', Georgia, serif", display:'flex', flexDirection:'column',
      padding:`${SPACING.paddingTop}px ${SPACING.paddingX}px ${SPACING.paddingBottom}px`,
      boxSizing:'border-box', overflow:'hidden'}}>
      <div style={{display:'flex', justifyContent:'space-between',
        fontFamily:"'JetBrains Mono', monospace", fontSize: TYPE_SCALE.micro,
        color: sectionFg, opacity:0.5, letterSpacing:'0.12em', textTransform:'uppercase'}}>
        <span>Part II</span>
        <span>§ 07 of 26</span>
      </div>
      <div style={{flex:1, display:'flex', flexDirection:'column', justifyContent:'center'}}>
        <Mono palette={palette} size="small" style={{color: palette.accent, letterSpacing:'0.20em', textTransform:'uppercase', marginBottom: 32, fontWeight:500}}>
          Part II — The proposal
        </Mono>
        <h1 style={{margin:0, fontSize: 120, fontWeight:400, lineHeight:0.98, letterSpacing:'-0.02em', color: sectionFg, maxWidth: 1600}}>
          Four primitives for a distributed fact-checking substrate.
        </h1>
        <div style={{display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gap: 40, marginTop: 80}}>
          {['Provenance graph','Validator network','Cascading falsification','Relative truth'].map((n, i) => (
            <div key={n} style={{borderTop:`2px solid ${palette.accent}`, paddingTop: 20}}>
              <Mono palette={palette} size="micro" style={{color: sectionFg, opacity:0.6, letterSpacing:'0.12em'}}>0{i+1}</Mono>
              <div style={{fontSize: TYPE_SCALE.subtitle - 6, fontWeight:500, marginTop: 8, color: sectionFg, lineHeight:1.1}}>{n}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function SProvenance() {
  const palette = usePalette();
  return (
    <Slide palette={palette} number={8} chapter="Part II · Primitives">
      <Stage palette={palette}>
        <Eyebrow palette={palette}>Primitive 01 — Claim provenance graph</Eyebrow>
        <Title palette={palette} style={{maxWidth: 1500, marginBottom: 40}}>
          Every claim is a node. Provenance is the primary data structure.
        </Title>
        <div style={{display:'grid', gridTemplateColumns:'1.1fr 1fr', gap: 60, alignItems:'start'}}>
          <div>
            <Body palette={palette} size="body" style={{color: palette.mute, maxWidth: 820, marginBottom: 28}}>
              A claim without a traceable lineage cannot participate. Every node links to upstream sources, evidence, the method of derivation, and the validators that have inspected it.
            </Body>
            <div style={{borderLeft:`2px solid ${palette.accent}`, paddingLeft: 24}}>
              {[
                ['hash', 'cryptographic claim id'],
                ['sources[]', 'upstream claims + URIs'],
                ['evidence[]', 'primary artefacts, signed'],
                ['method', 'how the claim was derived'],
                ['validators[]', 'signatures + domain scope'],
              ].map(([k,v]) => (
                <div key={k} style={{display:'grid', gridTemplateColumns:'240px 1fr', padding:'12px 0',
                  borderBottom:`1px dashed ${palette.rule}`, alignItems:'baseline'}}>
                  <Mono palette={palette} size="small" style={{color: palette.accent}}>{k}</Mono>
                  <span style={{fontSize: 24, color: palette.ink}}>{v}</span>
                </div>
              ))}
            </div>
          </div>
          <ProvenanceDiagram palette={palette}/>
        </div>
      </Stage>
    </Slide>
  );
}

function SValidators() {
  const palette = usePalette();
  return (
    <Slide palette={palette} number={9} chapter="Part II · Primitives">
      <Stage palette={palette}>
        <Eyebrow palette={palette}>Primitive 02 — Cross-checking validator network</Eyebrow>
        <Title palette={palette} style={{maxWidth: 1500, marginBottom: 40}}>
          Independent nodes verify claims — and verify each other.
        </Title>
        <div style={{display:'grid', gridTemplateColumns:'1fr 1.1fr', gap: 60, alignItems:'start'}}>
          <ValidatorDiagram palette={palette}/>
          <div>
            <Body palette={palette} size="body" style={{color: palette.mute, maxWidth: 820, marginBottom: 28}}>
              Validators — universities, libraries, newsrooms, research groups — stake reputation on claims they verify. Divergence from consensus within a domain costs standing in that domain.
            </Body>
            <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap: 24}}>
              {[
                ['Pluralism', 'No single validator, no single coalition, can dictate truth.'],
                ['Stake', 'Reputation is domain-scoped; no validator is universally trusted.'],
                ['Auditability', 'Every judgment is signed and written to the ledger.'],
                ['Divergence', 'Systematic drift from consensus erodes standing automatically.'],
              ].map(([h,t]) => (
                <div key={h} style={{borderTop:`1px solid ${palette.rule}`, paddingTop: 14}}>
                  <div style={{fontSize: TYPE_SCALE.small, fontWeight:500, marginBottom: 10, color: palette.ink}}>{h}</div>
                  <Body palette={palette} size="small" style={{color: palette.mute, fontSize: 22, lineHeight:1.4}}>{t}</Body>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Stage>
    </Slide>
  );
}

function SCascade() {
  const palette = usePalette();
  return (
    <Slide palette={palette} number={10} chapter="Part II · Primitives">
      <Stage palette={palette}>
        <Eyebrow palette={palette}>Primitive 03 — Cascading falsification</Eyebrow>
        <Title palette={palette} style={{maxWidth: 1500, marginBottom: 40}}>
          When a source falls, every dependent claim is re-evaluated.
        </Title>
        <CascadeDiagram palette={palette}/>
        <div style={{display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap: 48, marginTop: 48}}>
          {[
            ['Trigger', 'New evidence, successful dispute, or retracted source overturns a claim.'],
            ['Propagation', 'Dependents are marked for re-evaluation; the ledger records the chain.'],
            ['Notification', 'Push to every client and every AI system that cached the original claim.'],
          ].map(([h,t]) => (
            <div key={h}>
              <Mono palette={palette} size="micro" style={{color: palette.accent, letterSpacing:'0.14em', textTransform:'uppercase'}}>{h}</Mono>
              <Body palette={palette} size="small" style={{color: palette.mute, marginTop: 12, lineHeight:1.4}}>{t}</Body>
            </div>
          ))}
        </div>
      </Stage>
    </Slide>
  );
}

function SRelative() {
  const palette = usePalette();
  return (
    <Slide palette={palette} number={11} chapter="Part II · Primitives">
      <Stage palette={palette}>
        <Eyebrow palette={palette}>Primitive 04 — Relative truth across consensus domains</Eyebrow>
        <Title palette={palette} style={{maxWidth: 1600, fontSize: 68, marginBottom: 36}}>
          The protocol does not assume a universal truth function.
        </Title>
        <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap: 60, alignItems:'center'}}>
          <Body palette={palette} size="body" style={{color: palette.ink, maxWidth: 900, lineHeight:1.35}}>
            A scientific consensus, a legal consensus, a regional cultural consensus, a religious tradition — each is a named <em>epistemic frame</em>. A claim carries a truth value <em>within each frame it participates in</em>. The same statement can be verified in one domain and falsified in another. The network records both without collapsing them.
          </Body>
          <DomainsMatrix palette={palette}/>
        </div>
      </Stage>
    </Slide>
  );
}

function SArch() {
  const palette = usePalette();
  return (
    <Slide palette={palette} number={12} chapter="Part III · System">
      <Stage palette={palette}>
        <Eyebrow palette={palette}>Fig. 03 — System architecture</Eyebrow>
        <Title palette={palette} style={{maxWidth: 1500, marginBottom: 40}}>
          Three layers. Open at every transition.
        </Title>
        <ArchitectureDiagram palette={palette}/>
      </Stage>
    </Slide>
  );
}

function STensor() {
  const palette = usePalette();
  return (
    <Slide palette={palette} number={13} chapter="Part III · System">
      <Stage palette={palette}>
        <Eyebrow palette={palette}>Fig. 04 — The truth tensor</Eyebrow>
        <Title palette={palette} style={{maxWidth: 1700, fontSize: 68, marginBottom: 40}}>
          The state of the network is not a vector — it is a tensor.
        </Title>
        <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap: 60, alignItems:'start'}}>
          <TruthTensorDiagram palette={palette}/>
          <div>
            <Body palette={palette} size="body" style={{color: palette.mute, marginBottom: 28, maxWidth: 820}}>
              Each claim has coordinates: status per consensus domain, provenance depth, validator coverage, dispute history. The tensor is the public good the protocol produces.
            </Body>
            <div style={{borderTop:`1px solid ${palette.rule}`}}>
              {[
                ['axis α', 'claim id'],
                ['axis β', 'consensus domain'],
                ['axis γ', 'time'],
                ['value', '⟨status, provenance-depth, coverage, dispute-count⟩'],
              ].map(([k,v]) => (
                <div key={k} style={{display:'grid', gridTemplateColumns:'220px 1fr', padding:'18px 0',
                  borderBottom:`1px solid ${palette.rule}`, alignItems:'baseline'}}>
                  <Mono palette={palette} size="small" style={{color: palette.accent}}>{k}</Mono>
                  <Mono palette={palette} size="small" style={{color: palette.ink}}>{v}</Mono>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Stage>
    </Slide>
  );
}

function SExample() {
  const palette = usePalette();
  const rows = [
    { domain: 'scientific-historiography', status: 'partially-supported', color: palette.accentSoft, note: 'w/ documented caveats on causal weighting', cov: '12 validators' },
    { domain: 'regional-national-memory', status: 'settled', color: palette.validator, note: 'institutional + curricular consensus', cov: '28 validators' },
    { domain: 'revisionist-academic',     status: 'disputed', color: palette.dispute, note: 'active re-examination, minority position', cov: '9 validators' },
    { domain: 'journalism-default',       status: 'contested',  color: palette.mute, note: 'surfaces disagreement; no single default', cov: '—' },
  ];
  return (
    <Slide palette={palette} number={14} chapter="Part III · System">
      <Stage palette={palette}>
        <Eyebrow palette={palette}>Worked example — a contested historical claim</Eyebrow>
        <Title palette={palette} style={{maxWidth: 1500, marginBottom: 28}}>
          One claim, four domains, no collapse.
        </Title>
        <div style={{padding:'22px 28px', background: palette.panel, border:`1px solid ${palette.rule}`,
          marginBottom: 28, fontFamily:"'Source Serif 4', serif", fontSize: TYPE_SCALE.small + 4,
          color: palette.ink, fontStyle:'italic', lineHeight: 1.25, maxWidth: 1700}}>
          "Event X was the principal cause of outcome Y in the twentieth-century conflict Z."
          <Mono palette={palette} size="micro" style={{display:'block', fontStyle:'normal', color: palette.mute, marginTop: 8, letterSpacing:'0.08em'}}>
            claim-id: 0x9a3f…c421 · provenance-depth: 7 · validators: 34
          </Mono>
        </div>
        <div style={{display:'flex', flexDirection:'column', border:`1px solid ${palette.rule}`}}>
          <div style={{display:'grid', gridTemplateColumns:'360px 260px 1fr 180px',
            padding:'16px 28px', background: palette.panel, borderBottom:`1px solid ${palette.rule}`,
            fontFamily:"'JetBrains Mono', monospace", fontSize: TYPE_SCALE.micro,
            color: palette.mute, letterSpacing:'0.10em', textTransform:'uppercase'}}>
            <span>Consensus domain</span>
            <span>Status</span>
            <span>Note</span>
            <span style={{textAlign:'right'}}>Coverage</span>
          </div>
          {rows.map((r, i) => (
            <div key={r.domain} style={{display:'grid', gridTemplateColumns:'360px 260px 1fr 180px',
              padding:'20px 28px', borderBottom: i < rows.length - 1 ? `1px solid ${palette.rule}` : 'none',
              alignItems:'center', background: palette.bg}}>
              <Mono palette={palette} size="small" style={{color: palette.ink}}>{r.domain}</Mono>
              <div style={{display:'flex', alignItems:'center', gap: 12}}>
                <span style={{width: 10, height: 10, background: r.color, borderRadius:'50%', display:'inline-block'}}/>
                <Mono palette={palette} size="small" style={{color: palette.ink}}>{r.status}</Mono>
              </div>
              <Body palette={palette} size="small" style={{color: palette.mute, fontSize: 22}}>{r.note}</Body>
              <Mono palette={palette} size="small" style={{color: palette.accent, textAlign:'right'}}>{r.cov}</Mono>
            </div>
          ))}
        </div>
      </Stage>
    </Slide>
  );
}

function SAIIntegration() {
  const palette = usePalette();
  return (
    <Slide palette={palette} number={15} chapter="Part IV · Integration">
      <Stage palette={palette}>
        <Eyebrow palette={palette}>Integration surface for AI systems</Eyebrow>
        <Title palette={palette} style={{maxWidth: 1500, marginBottom: 40}}>
          Ground outputs in the tensor, before you emit.
        </Title>
        <div style={{display:'grid', gridTemplateColumns:'1.1fr 1fr', gap: 56}}>
          <AIFlowDiagram palette={palette}/>
          <div>
            <div style={{background: palette.ink, color: palette.bg, padding:'28px 32px',
              fontFamily:"'JetBrains Mono', monospace", fontSize: 22, lineHeight: 1.55}}>
              <div style={{color: palette.bg, opacity: 0.5, marginBottom: 10}}>// pre-emit grounding check</div>
              <div><span style={{color: palette.accent}}>const</span> report = <span style={{color: palette.accent}}>await</span> veritas.check(&#123;</div>
              <div style={{paddingLeft: 20}}>claims: extractedClaims,</div>
              <div style={{paddingLeft: 20}}>domain: <span style={{color:'#a8d4b9'}}>"scientific-default"</span>,</div>
              <div style={{paddingLeft: 20}}>minValidators: 3,</div>
              <div>&#125;);</div>
              <div style={{marginTop: 12, color: palette.bg, opacity:0.5}}>// report.falsified · .contested · .unsupported</div>
            </div>
            <div style={{marginTop: 28, display:'grid', gridTemplateColumns:'1fr 1fr', gap: 16}}>
              {[
                ['Suppress', 'falsified claims are removed'],
                ['Surface', 'contested claims are shown honestly'],
                ['Qualify', 'unsupported claims are flagged'],
                ['Attribute', 'every kept claim cites its domain'],
              ].map(([h,t]) => (
                <div key={h} style={{borderTop:`1px solid ${palette.rule}`, paddingTop: 12}}>
                  <Mono palette={palette} size="micro" style={{color: palette.accent, letterSpacing:'0.14em', textTransform:'uppercase'}}>{h}</Mono>
                  <Body palette={palette} size="small" style={{color: palette.mute, fontSize: 22, marginTop: 6}}>{t}</Body>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Stage>
    </Slide>
  );
}

function SImpactAI() {
  const palette = usePalette();
  return (
    <Slide palette={palette} number={16} chapter="Part V · Impact">
      <Stage palette={palette}>
        <Eyebrow palette={palette}>Expected impact — AI systems</Eyebrow>
        <Title palette={palette} style={{maxWidth: 1400, marginBottom: 48}}>
          Three projected effects on inference-time economics.
        </Title>
        <ImpactBars palette={palette}/>
        <Mono palette={palette} size="micro" style={{color: palette.mute, marginTop: 28, letterSpacing:'0.08em', maxWidth: 1500}}>
          Projections, not promises. Magnitudes are directional and dependent on task class, domain coverage, and integration depth. Methodology — working paper, § 7.
        </Mono>
      </Stage>
    </Slide>
  );
}

function SImpactEpistemic() {
  const palette = usePalette();
  return (
    <Slide palette={palette} number={17} chapter="Part V · Impact">
      <Stage palette={palette}>
        <Eyebrow palette={palette}>Expected impact — epistemic infrastructure</Eyebrow>
        <Title palette={palette} style={{maxWidth: 1700, fontSize: 72, lineHeight:1.05, marginBottom: 48}}>
          A shared substrate consolidates parallel, incompatible fact-checking.
        </Title>
        <div style={{display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap: 40}}>
          {[
            ['For citizens', 'A structured, explicit map of where a claim stands and according to whom — not a single verdict handed down.'],
            ['For policy-makers', 'Visibility into meta-consensus: the pattern of agreement and disagreement across domains is itself a civic good.'],
            ['For institutions', 'Fact-checking organizations do not compete — they federate. Their signatures compound, they do not cancel.'],
          ].map(([h,t]) => (
            <div key={h} style={{borderTop:`2px solid ${palette.ink}`, paddingTop: 20}}>
              <Mono palette={palette} size="small" style={{color: palette.accent, letterSpacing:'0.12em', textTransform:'uppercase'}}>{h}</Mono>
              <Body palette={palette} size="body" style={{color: palette.ink, marginTop: 16, lineHeight:1.3}}>{t}</Body>
            </div>
          ))}
        </div>
      </Stage>
    </Slide>
  );
}

function SOpenQuestions() {
  const palette = usePalette();
  const qs = [
    ['Validator reputation', 'How should stake be weighted, decayed, and slashed across domains?'],
    ['Domain gerrymandering', 'How do we prevent adversaries from spinning up sham consensus domains to launder claims?'],
    ['Privacy-sensitive claims', 'What happens when source artefacts cannot be public — medical, legal, national-security?'],
    ['Bridging to institutions', 'How does the protocol federate with existing fact-checking bodies without subsuming them?'],
    ['Governance', 'Who decides the specification, and by what process do consensus domains themselves evolve?'],
    ['Adversarial AI', 'What defences exist when the adversary is itself a state-of-the-art generative system?'],
  ];
  return (
    <Slide palette={palette} number={18} chapter="Part VI · Open work">
      <Stage palette={palette}>
        <Eyebrow palette={palette}>Open research questions</Eyebrow>
        <Title palette={palette} style={{maxWidth: 1500, marginBottom: 44}}>
          Six questions we would like to work on with you.
        </Title>
        <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap: '28px 72px'}}>
          {qs.map(([h,t], i) => (
            <div key={h} style={{display:'grid', gridTemplateColumns:'72px 1fr', gap: 20, alignItems:'start'}}>
              <Mono palette={palette} size="small" style={{color: palette.accent, fontWeight:500}}>Q·{String(i+1).padStart(2,'0')}</Mono>
              <div>
                <div style={{fontSize: TYPE_SCALE.small + 2, fontWeight: 500, color: palette.ink, marginBottom: 8}}>{h}</div>
                <Body palette={palette} size="small" style={{color: palette.mute, fontSize: 22, lineHeight:1.4}}>{t}</Body>
              </div>
            </div>
          ))}
        </div>
      </Stage>
    </Slide>
  );
}

function SRoadmap() {
  const palette = usePalette();
  const phases = [
    { n: 'Phase I', t: '0 – 12 months', h: 'Consortium + specification + testnet',
      items: ['Form research consortium', 'Formal spec of the 4 primitives', 'Testnet with 5–10 partner validators', 'First public working paper'] },
    { n: 'Phase II', t: '12 – 24 months', h: 'Public beta + AI integrations + audits',
      items: ['Public validator beta', 'Integrations with 1–2 AI systems', 'First independent security + governance audits', 'Consensus-domain charter v1'] },
    { n: 'Phase III', t: '24 – 48 months', h: 'Open governance + sustainability',
      items: ['Move governance to a multi-stakeholder foundation', 'Expand consensus domains', 'Public interest operating model', 'Interop with existing fact-checking bodies'] },
  ];
  return (
    <Slide palette={palette} number={19} chapter="Part VI · Roadmap">
      <Stage palette={palette}>
        <Eyebrow palette={palette}>Roadmap</Eyebrow>
        <Title palette={palette} style={{maxWidth: 1500, marginBottom: 44}}>
          Three phases, built in the open.
        </Title>
        <div style={{display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap: 32}}>
          {phases.map((ph, i) => (
            <div key={ph.n} style={{border:`1px solid ${palette.rule}`, padding:'28px 28px',
              background: i === 0 ? palette.panel : palette.bg}}>
              <div style={{display:'flex', justifyContent:'space-between', alignItems:'baseline', marginBottom: 16}}>
                <Mono palette={palette} size="small" style={{color: palette.accent, letterSpacing:'0.12em', textTransform:'uppercase', fontWeight:500}}>{ph.n}</Mono>
                <Mono palette={palette} size="micro" style={{color: palette.mute}}>{ph.t}</Mono>
              </div>
              <div style={{fontSize: TYPE_SCALE.subtitle - 10, fontWeight:500, color: palette.ink, marginBottom: 22, lineHeight:1.15}}>{ph.h}</div>
              <ul style={{margin:0, padding:0, listStyle:'none'}}>
                {ph.items.map(x => (
                  <li key={x} style={{padding:'10px 0', borderTop:`1px dashed ${palette.rule}`,
                    fontSize: 22, color: palette.ink, lineHeight:1.3}}>
                    <span style={{color: palette.accent, marginRight: 10}}>→</span>{x}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Stage>
    </Slide>
  );
}

function SCall() {
  const palette = usePalette();
  return (
    <div style={{width:'100%', height:'100%', background: palette.bg, color: palette.ink,
      fontFamily:"'Source Serif 4', Georgia, serif", display:'flex', flexDirection:'column',
      padding:`${SPACING.paddingTop}px ${SPACING.paddingX}px ${SPACING.paddingBottom}px`}}>
      <div style={{display:'flex', justifyContent:'space-between',
        fontFamily:"'JetBrains Mono', monospace", fontSize: TYPE_SCALE.micro,
        color: palette.mute, letterSpacing:'0.12em', textTransform:'uppercase'}}>
        <span>Call for research partners</span>
        <span>§ 20 of 20</span>
      </div>
      <div style={{flex:1, display:'flex', flexDirection:'column', justifyContent:'center', maxWidth: 1600}}>
        <Mono palette={palette} size="small" style={{color: palette.accent, letterSpacing:'0.20em', textTransform:'uppercase', marginBottom: 32, fontWeight:500}}>
          Invitation
        </Mono>
        <h1 style={{margin:0, fontSize: 104, fontWeight:400, lineHeight:0.98, letterSpacing:'-0.02em', color: palette.ink, textWrap:'balance'}}>
          We are looking for research partners to build this with us.
        </h1>
        <div style={{marginTop: 44, fontSize: TYPE_SCALE.subtitle - 4, lineHeight:1.3, color: palette.mute, maxWidth: 1500, fontStyle:'italic'}}>
          Universities, standards bodies, libraries, newsrooms, AI labs, policy institutes — if any of this resonates with your agenda, we would very much like to talk.
        </div>
        <div style={{display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gap: 32, marginTop: 72}}>
          {[
            ['Co-author', 'the formal specification'],
            ['Operate', 'a validator in the testnet'],
            ['Audit', 'the protocol in the open'],
            ['Charter', 'a consensus domain'],
          ].map(([h,t]) => (
            <div key={h} style={{borderTop:`2px solid ${palette.accent}`, paddingTop: 16}}>
              <div style={{fontSize: TYPE_SCALE.subtitle - 12, fontWeight:500, color: palette.ink, marginBottom: 8}}>{h}</div>
              <Mono palette={palette} size="micro" style={{color: palette.mute}}>{t}</Mono>
            </div>
          ))}
        </div>
      </div>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-end',
        fontFamily:"'JetBrains Mono', monospace", fontSize: TYPE_SCALE.micro,
        color: palette.mute, letterSpacing:'0.10em', borderTop:`1px solid ${palette.rule}`, paddingTop: 24}}>
        <span>collaborative fact-checking working group · draft v0.1</span>
        <span style={{color: palette.ink, fontWeight:500}}>contact → veritas-wg@proposal</span>
      </div>
    </div>
  );
}

window.__slides = [
  SCover, SAbstract, SProblem, SNumbers, STax, SCentral,
  SProposalSection, SProvenance, SValidators, SCascade, SRelative,
  SArch, STensor, SExample, SAIIntegration,
  SImpactAI, SImpactEpistemic,
  ...(window.__componentSlides || []),
  ...(window.__priorArtSlides || []),
  SOpenQuestions, SRoadmap, SCall,
];
