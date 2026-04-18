/* Veritas Protocol — Part III component slides (5 new) */

function SCompDB() {
  const palette = usePalette();
  return (
    <Slide palette={palette} number={15} chapter="Part III · Components">
      <Stage palette={palette}>
        <Eyebrow palette={palette}>Component 01 — Multidimensional claim store</Eyebrow>
        <Title palette={palette} style={{maxWidth: 1500, marginBottom: 36}}>
          A database designed to hold facts with more than one truth value.
        </Title>
        <div style={{display:'grid', gridTemplateColumns:'1fr 1.1fr', gap: 56, alignItems:'start'}}>
          <div>
            <Body palette={palette} size="body" style={{color: palette.mute, marginBottom: 24}}>
              A sparse tensor indexed by (claim, domain, time). Writes are append-only and signed; reads are scoped to a declared domain set.
            </Body>
            <div style={{borderLeft:`2px solid ${palette.accent}`, paddingLeft: 22}}>
              {[
                ['content-addressed', 'claims and sources keyed by hash'],
                ['append-only', 'history preserved; revisions are new versions'],
                ['CRDT merge', 'validators converge without central coordination'],
                ['sparse', 'most (claim, domain) pairs are empty — that is meaningful'],
                ['versioned read', 'time axis lets agents pin a snapshot'],
              ].map(([k, v]) => (
                <div key={k} style={{display:'grid', gridTemplateColumns:'240px 1fr', padding:'10px 0',
                  borderBottom:`1px dashed ${palette.rule}`, alignItems:'baseline'}}>
                  <Mono palette={palette} size="small" style={{color: palette.accent}}>{k}</Mono>
                  <span style={{fontSize: 22, color: palette.ink}}>{v}</span>
                </div>
              ))}
            </div>
          </div>
          <MultiDimDBDiagram palette={palette}/>
        </div>
      </Stage>
    </Slide>
  );
}

function SCompProtocol() {
  const palette = usePalette();
  return (
    <Slide palette={palette} number={16} chapter="Part III · Components">
      <Stage palette={palette}>
        <Eyebrow palette={palette}>Component 02 — Verification protocol &amp; tokenomics</Eyebrow>
        <Title palette={palette} style={{maxWidth: 1600, marginBottom: 32}}>
          Hybrid: verification as PoW, signing &amp; compilation as PoS.
        </Title>
        <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap: 32, marginBottom: 28}}>
          <div style={{padding:'26px 30px', background: palette.panel, border:`1px solid ${palette.rule}`}}>
            <Mono palette={palette} size="micro" style={{color: palette.accent, letterSpacing:'0.14em', textTransform:'uppercase'}}>Proof of work</Mono>
            <div style={{fontSize: 32, fontWeight:500, marginTop: 12, marginBottom: 12, color: palette.ink, lineHeight:1.15}}>
              Verification labour is the mining.
            </div>
            <Body palette={palette} size="small" style={{color: palette.mute, fontSize: 22, lineHeight:1.4}}>
              Fetching primary sources, reproducing evidence, building chains of custody — real, costly work. Rewards compensate the effort; duplicated work is credited across co-verifiers.
            </Body>
          </div>
          <div style={{padding:'26px 30px', background: palette.panel, border:`1px solid ${palette.rule}`}}>
            <Mono palette={palette} size="micro" style={{color: palette.accent, letterSpacing:'0.14em', textTransform:'uppercase'}}>Proof of stake</Mono>
            <div style={{fontSize: 32, fontWeight:500, marginTop: 12, marginBottom: 12, color: palette.ink, lineHeight:1.15}}>
              Signing &amp; compilation require skin in the game.
            </div>
            <Body palette={palette} size="small" style={{color: palette.mute, fontSize: 22, lineHeight:1.4}}>
              Attaching a judgment to a claim, and compiling per-domain consensus snapshots, require staked reputation — slashable on provable misbehaviour, decaying on inactivity.
            </Body>
          </div>
        </div>
        <div style={{display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gap: 24, borderTop:`1px solid ${palette.rule}`, paddingTop: 22}}>
          {[
            ['Sybil resistance', 'PoW cost + domain-scoped stake floor'],
            ['Collusion cost', 'Cross-domain cross-checks force divergence to surface'],
            ['Bribery ceiling', 'Slash &gt; expected bribe across concurrent domains'],
            ['Long-range attack', 'Anchoring to external time-stamps + social checkpoints'],
          ].map(([h,t]) => (
            <div key={h}>
              <Mono palette={palette} size="micro" style={{color: palette.accent, letterSpacing:'0.12em', textTransform:'uppercase'}}>{h}</Mono>
              <Body palette={palette} size="small" style={{color: palette.mute, fontSize: 20, marginTop: 8, lineHeight:1.4}} dangerouslySetInnerHTML={{__html:t}}/>
            </div>
          ))}
        </div>
      </Stage>
    </Slide>
  );
}

function SCompTools() {
  const palette = usePalette();
  return (
    <Slide palette={palette} number={17} chapter="Part III · Components">
      <Stage palette={palette}>
        <Eyebrow palette={palette}>Component 03 — User tools for consensus mapping</Eyebrow>
        <Title palette={palette} style={{maxWidth: 1600, marginBottom: 40}}>
          Help people find, compose, and inhabit their domains.
        </Title>
        <div style={{display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap: 36}}>
          {[
            ['Domain picker', 'A first-run tool that helps a user declare which consensus domains they want to reason within — scientific, legal, regional, community. Composable, not exclusive.'],
            ['Disagreement lens', 'A view that highlights where declared domains disagree on a given page or claim. Not to resolve; to make the disagreement legible.'],
            ['Provenance inspector', 'Hover a claim, see its full DAG of sources, validators, and dispute history — scoped to the user\u2019s chosen frame.'],
            ['Domain composer', 'Advanced users (researchers, journalists) can define a weighted blend of existing domains as a new named frame, and share it.'],
            ['Personal archive', 'What the user has read, believed, and later seen falsified — a private record of their own epistemic trajectory.'],
            ['Reader defaults', 'Sensible off-the-shelf presets so the mainstream user never has to configure anything to get a good experience.'],
          ].map(([h,t]) => (
            <div key={h} style={{borderTop:`2px solid ${palette.ink}`, paddingTop: 16}}>
              <div style={{fontSize: 28, fontWeight:500, color: palette.ink, marginBottom: 10, lineHeight:1.15}}>{h}</div>
              <Body palette={palette} size="small" style={{color: palette.mute, fontSize: 22, lineHeight:1.4}}>{t}</Body>
            </div>
          ))}
        </div>
      </Stage>
    </Slide>
  );
}

function SCompCerts() {
  const palette = usePalette();
  return (
    <Slide palette={palette} number={18} chapter="Part III · Components">
      <Stage palette={palette}>
        <Eyebrow palette={palette}>Component 04 — Site certificates</Eyebrow>
        <Title palette={palette} style={{maxWidth: 1500, marginBottom: 40}}>
          A TLS-analogue for the claim layer of the web.
        </Title>
        <div style={{display:'grid', gridTemplateColumns:'1.1fr 1fr', gap: 56, alignItems:'start'}}>
          <div>
            <Body palette={palette} size="body" style={{color: palette.mute, marginBottom: 28}}>
              A site or publisher that commits to emitting only protocol-resolvable claims earns a <em>Veritas certificate</em>. Browsers and agents read it the way they read TLS: a small, verifiable signal of structural trust — not an endorsement of content.
            </Body>
            <div style={{borderLeft:`2px solid ${palette.accent}`, paddingLeft: 22}}>
              {[
                ['cert class A', 'every claim resolves to a signed node'],
                ['cert class B', 'majority of claims resolve; remainder flagged'],
                ['cert class C', 'opinion + commentary, clearly marked as such'],
                ['revocation', 'cert is slashed when uncited claims accrue'],
                ['UA indicator', 'browser chrome shows class, domain scope, freshness'],
              ].map(([k, v]) => (
                <div key={k} style={{display:'grid', gridTemplateColumns:'220px 1fr', padding:'10px 0',
                  borderBottom:`1px dashed ${palette.rule}`, alignItems:'baseline'}}>
                  <Mono palette={palette} size="small" style={{color: palette.accent}}>{k}</Mono>
                  <span style={{fontSize: 22, color: palette.ink}}>{v}</span>
                </div>
              ))}
            </div>
          </div>
          <CertBadge palette={palette}/>
        </div>
      </Stage>
    </Slide>
  );
}

function CertBadge({ palette }) {
  const p = palette;
  return (
    <div style={{border:`1px solid ${p.rule}`, padding: 28, background: p.panel}}>
      <div style={{display:'flex', alignItems:'center', gap: 18, padding:'16px 18px',
        background: p.bg, border:`1px solid ${p.rule}`, marginBottom: 20}}>
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
          <path d="M12 2L3 6v6c0 5 4 9 9 10 5-1 9-5 9-10V6l-9-4z" stroke={p.validator} strokeWidth="1.5"/>
          <path d="M8 12l3 3 5-6" stroke={p.validator} strokeWidth="1.5"/>
        </svg>
        <div style={{flex:1}}>
          <div style={{fontFamily:"'JetBrains Mono', monospace", fontSize: 14, color: p.ink, letterSpacing:'0.06em'}}>journal.example.org</div>
          <div style={{fontFamily:"'JetBrains Mono', monospace", fontSize: 12, color: p.mute, marginTop: 4}}>Veritas · class A · scientific-default · fresh 4h</div>
        </div>
      </div>
      {[
        ['claims on page', '23 / 23 resolved'],
        ['validators touched', '47 independent signatures'],
        ['falsified in 30d', '0'],
        ['contested in domain', '2 (surfaced)'],
      ].map(([k,v]) => (
        <div key={k} style={{display:'grid', gridTemplateColumns:'1fr auto', padding:'10px 0',
          borderBottom:`1px dashed ${p.rule}`, fontFamily:"'JetBrains Mono', monospace", fontSize: 14}}>
          <span style={{color: p.mute}}>{k}</span>
          <span style={{color: p.ink}}>{v}</span>
        </div>
      ))}
      <Mono palette={p} size="micro" style={{color: p.mute, marginTop: 16, display:'block', letterSpacing:'0.08em'}}>
        mock — browser cert inspector
      </Mono>
    </div>
  );
}

function SCompP2P() {
  const palette = usePalette();
  return (
    <Slide palette={palette} number={19} chapter="Part III · Components">
      <Stage palette={palette}>
        <Eyebrow palette={palette}>Component 05 — P2P notification fabric</Eyebrow>
        <Title palette={palette} style={{maxWidth: 1600, marginBottom: 36}}>
          When a fact falls, the news travels peer-to-peer.
        </Title>
        <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap: 56, alignItems:'start'}}>
          <P2PDiagram palette={palette}/>
          <div>
            <Body palette={palette} size="body" style={{color: palette.mute, marginBottom: 24}}>
              Falsification and dispute events are gossiped peer-to-peer across subscribed clients and agents. No central relay. Propagation is logarithmic in the network and near-free per message.
            </Body>
            <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap: 20}}>
              {[
                ['Fast', 'full-network reach in log(N) hops — seconds, not hours'],
                ['Cheap', 'messages are small + signed; no per-message infra cost'],
                ['Resilient', 'no single relay to capture, censor, or overload'],
                ['Scoped', 'clients subscribe only to domains they use — silent otherwise'],
                ['Priority', 'cascades carry severity: silent re-eval vs. urgent retraction'],
                ['Privacy', 'subscriptions are hashed; relays never see user interests'],
              ].map(([h,t]) => (
                <div key={h} style={{borderTop:`1px solid ${palette.rule}`, paddingTop: 12}}>
                  <Mono palette={palette} size="micro" style={{color: palette.accent, letterSpacing:'0.14em', textTransform:'uppercase'}}>{h}</Mono>
                  <Body palette={palette} size="small" style={{color: palette.mute, fontSize: 20, marginTop: 6, lineHeight:1.4}}>{t}</Body>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Stage>
    </Slide>
  );
}

window.__componentSlides = [SCompDB, SCompProtocol, SCompTools, SCompCerts, SCompP2P];
