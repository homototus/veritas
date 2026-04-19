/* Veritas Protocol — Prior art & foundations (Part VIII) */

function SPriorArtSection() {
  const palette = usePalette();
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
        <span>Part VIII · Prior art</span>
        <span>Where to stand on shoulders</span>
      </div>
      <div style={{flex:1, display:'flex', flexDirection:'column', justifyContent:'center', minWidth:0}}>
        <Mono palette={palette} size="small" style={{color: palette.accent, letterSpacing:'0.20em', textTransform:'uppercase', marginBottom: 32, fontWeight:500}}>
          Part VIII — What already exists
        </Mono>
        <h1 style={{margin:0, fontSize: 104, fontWeight:400, lineHeight:0.98, letterSpacing:'-0.02em', color: sectionFg, maxWidth: 1500}}>
          We are not the first. That is good news.
        </h1>
        <div style={{marginTop: 56, maxWidth: 1400, fontSize: 30, lineHeight: 1.45, color: sectionFg, opacity: 0.82}}>
          Content provenance, fact-check markup, decentralized trust registries, and crypto-incentivised verification already exist as working standards and running projects. The protocol's job is not to invent from scratch — it is to compose, extend, and fix what is missing.
        </div>
      </div>
    </div>
  );
}

function SPriorArtMap() {
  const palette = usePalette();
  const rows = [
    {
      band: 'Content provenance',
      items: [
        ['C2PA / Content Credentials', 'Open standard — cryptographically signed assertions about how media was made and edited. X.509-rooted trust list. Adobe, Microsoft, BBC, NYT, Intel, Sony, etc.'],
        ['Content Authenticity Initiative', 'CAI is the tooling/adoption coalition that implements C2PA. 600+ members.'],
      ],
    },
    {
      band: 'Fact-check interchange',
      items: [
        ['schema.org/ClaimReview', 'Open JSON-LD schema for fact-check records. Used by PolitiFact, Snopes, FactCheck.org, Washington Post, IFCN signatories worldwide.'],
        ['Google Fact Check Tools / DataCommons', 'Public feed + Markup Tool. ClaimReview is the de-facto lingua franca.'],
      ],
    },
    {
      band: 'Decentralized identity',
      items: [
        ['W3C Verifiable Credentials', 'Recommendation for signed, verifiable claims about subjects. Production-grade.'],
        ['W3C Decentralized Identifiers (DIDs)', 'Resolver-agnostic identifiers with a formal data model. Issuer-holder-verifier triangle.'],
      ],
    },
    {
      band: 'Crypto-incentivised verification',
      items: [
        ['Fact Protocol', 'Two-factor (News Registrar → News Validator) model with FACT token incentives. Multi-chain, CAI-aligned.'],
        ['Bitpress — Proof-of-Trust', 'Journalist-network ledger; bulletins reference each other via citations; consensus weighted by trust.'],
        ['Swarm Network / Truth Protocol', 'On-chain claim verification by AI-agent swarms. NFT-licensed validators. $13M raised, Rollup News as adopter.'],
      ],
    },
    {
      band: 'Academic prototypes',
      items: [
        ['DEFC (Hyperledger Besu)', 'Brazilian architecture — smart-contract-based fact-check registry with AI-assisted scoring.'],
        ['Torky 2019 — Proof of Credibility', 'Early source-credibility consensus formula. Weak on provenance; instructive on pitfalls.'],
        ['Sengupta 2021 — ProBlock', 'Consensus algorithm rating credibility of the fact-checkers themselves.'],
      ],
    },
  ];
  return (
    <Slide palette={palette} number={27} chapter="Part VIII · Prior art">
      <Stage palette={palette}>
        <Eyebrow palette={palette}>The existing landscape — what we build on</Eyebrow>
        <Title palette={palette} style={{maxWidth: 1600, fontSize: 58, marginBottom: 32}}>
          Four layers of prior work, none of them complete on its own.
        </Title>
        <div style={{display:'grid', gridTemplateColumns:'260px 1fr', rowGap: 18, columnGap: 40}}>
          {rows.map((r, i) => (
            <React.Fragment key={r.band}>
              <div style={{borderTop:`2px solid ${palette.accent}`, paddingTop: 14}}>
                <Mono palette={palette} size="small" style={{color: palette.accent, letterSpacing:'0.12em', textTransform:'uppercase', fontWeight:500}}>
                  0{i+1} · {r.band}
                </Mono>
              </div>
              <div style={{borderTop:`1px solid ${palette.rule}`, paddingTop: 14, display:'grid', gap: 10}}>
                {r.items.map(([name, desc]) => (
                  <div key={name} style={{display:'grid', gridTemplateColumns:'360px 1fr', gap: 18, alignItems:'baseline'}}>
                    <div style={{fontSize: 22, fontWeight:500, color: palette.ink}}>{name}</div>
                    <Body palette={palette} size="small" style={{color: palette.mute, fontSize: 20, lineHeight: 1.4, margin:0}}>{desc}</Body>
                  </div>
                ))}
              </div>
            </React.Fragment>
          ))}
        </div>
      </Stage>
    </Slide>
  );
}

function SPriorArtGap() {
  const palette = usePalette();
  const comp = [
    ['Per-claim signature',        true,  false, 'C2PA signs media assets, not granular statements. ClaimReview is a document tag, not a signature.'],
    ['Claim-level provenance DAG', false, false, 'C2PA does asset-history. No standard links one claim to its upstream claims.'],
    ['Plural / relative verdicts', false, false, 'Every existing system produces one verdict. None model domain-relative truth.'],
    ['Validator reputation on-chain', false, true,  'Fact Protocol, Bitpress, Swarm all do this. Viable web3 foundation to borrow from.'],
    ['Cascading falsification',    false, false, 'No system propagates a retraction downstream through dependents.'],
    ['Open interchange schema',    true,  false, 'ClaimReview exists, but flat — no domains, no dispute stream.'],
    ['Content-level trust cert',   true,  false, 'C2PA covers assets. No equivalent for "this site signs under these domains".'],
  ];
  return (
    <Slide palette={palette} number={28} chapter="Part VIII · Prior art">
      <Stage palette={palette}>
        <Eyebrow palette={palette}>Gap analysis — what is missing</Eyebrow>
        <Title palette={palette} style={{maxWidth: 1600, fontSize: 58, marginBottom: 28}}>
          The standards are solid. The composition is the open problem.
        </Title>
        <div style={{display:'grid', gridTemplateColumns:'1.1fr 140px 140px 2fr', columnGap: 24, rowGap: 0}}>
          <div style={{borderBottom:`2px solid ${palette.ink}`, paddingBottom: 10}}>
            <Mono palette={palette} size="small" style={{color: palette.ink, letterSpacing:'0.1em', textTransform:'uppercase'}}>Capability</Mono>
          </div>
          <div style={{borderBottom:`2px solid ${palette.ink}`, paddingBottom: 10, textAlign:'center'}}>
            <Mono palette={palette} size="small" style={{color: palette.ink, letterSpacing:'0.1em', textTransform:'uppercase'}}>Std bodies</Mono>
            <div style={{fontSize: 16, color: palette.mute, marginTop: 4}}>C2PA · W3C · schema.org</div>
          </div>
          <div style={{borderBottom:`2px solid ${palette.ink}`, paddingBottom: 10, textAlign:'center'}}>
            <Mono palette={palette} size="small" style={{color: palette.ink, letterSpacing:'0.1em', textTransform:'uppercase'}}>Web3 Projects</Mono>
            <div style={{fontSize: 16, color: palette.mute, marginTop: 4}}>Fact · Bitpress · Swarm</div>
          </div>
          <div style={{borderBottom:`2px solid ${palette.ink}`, paddingBottom: 10}}>
            <Mono palette={palette} size="small" style={{color: palette.ink, letterSpacing:'0.1em', textTransform:'uppercase'}}>Note</Mono>
          </div>

          {comp.map(([cap, std, web3, note]) => (
            <React.Fragment key={cap}>
              <div style={{padding:'16px 0', borderBottom:`1px dashed ${palette.rule}`, fontSize: 22, color: palette.ink}}>{cap}</div>
              <div style={{padding:'16px 0', borderBottom:`1px dashed ${palette.rule}`, textAlign:'center', fontFamily:"'JetBrains Mono', monospace", fontSize: 22, color: std ? palette.validator : palette.dispute}}>{std ? '●' : '○'}</div>
              <div style={{padding:'16px 0', borderBottom:`1px dashed ${palette.rule}`, textAlign:'center', fontFamily:"'JetBrains Mono', monospace", fontSize: 22, color: web3 ? palette.validator : palette.dispute}}>{web3 ? '●' : '○'}</div>
              <div style={{padding:'16px 0', borderBottom:`1px dashed ${palette.rule}`, fontSize: 20, color: palette.mute, lineHeight: 1.4}}>{note}</div>
            </React.Fragment>
          ))}
        </div>
        <div style={{marginTop: 24, padding:'16px 22px', borderLeft:`3px solid ${palette.accent}`, background: palette.panel}}>
          <Body palette={palette} size="small" style={{color: palette.ink, fontSize: 22, lineHeight:1.4, margin:0}}>
            <strong>Takeaway.</strong> Provenance (C2PA), claim schema (ClaimReview), identity (VC/DID) and crypto-incentives (Fact/Bitpress/Swarm) each solve a slice. None solve provenance-DAG-plus-plural-verdicts together. That is the remaining work.
          </Body>
        </div>
      </Stage>
    </Slide>
  );
}

function SPriorArtStandardsBodies() {
  const palette = usePalette();
  return (
    <Slide palette={palette} number={29} chapter="Part VIII · Prior art">
      <Stage palette={palette}>
        <Eyebrow palette={palette}>Standards bodies &amp; where the conversation lives</Eyebrow>
        <Title palette={palette} style={{maxWidth: 1600, fontSize: 58, marginBottom: 28}}>
          Not the IAB. Different rooms, closer to the work.
        </Title>
        <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap: 40}}>
          <div style={{border:`1px solid ${palette.rule}`, background: palette.panel, padding:'24px 28px'}}>
            <Mono palette={palette} size="small" style={{color: palette.accent, letterSpacing:'0.12em', textTransform:'uppercase', fontWeight:500}}>Active venues</Mono>
            <ul style={{margin:'14px 0 0', padding:0, listStyle:'none'}}>
              {[
                ['C2PA', 'Joint Development Foundation project. Content-provenance spec (v2.x). Open technical working group — this is where provenance is decided.'],
                ['Content Authenticity Initiative', 'Adobe-led adoption coalition. 600+ members including BBC, Microsoft, Sony, Getty, NYT.'],
                ['W3C Credentials CG', 'VC Data Model, DID Core. Where identity & signature standards are settled.'],
                ['IFCN (Poynter)', 'International Fact-Checking Network — the Code of Principles + governance norms for human fact-checkers.'],
                ['Duke Reporters\' Lab', 'Stewards of ClaimReview, maintain the global fact-check registry.'],
                ['Partnership on AI — Responsible Practices for Synthetic Media', 'Cross-industry framework for disclosure.'],
              ].map(([k,v]) => (
                <li key={k} style={{padding:'12px 0', borderTop:`1px dashed ${palette.rule}`}}>
                  <div style={{fontSize: 22, fontWeight:500, color: palette.ink, marginBottom: 4}}>{k}</div>
                  <Body palette={palette} size="small" style={{color: palette.mute, fontSize: 20, lineHeight: 1.4, margin:0}}>{v}</Body>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div style={{border:`1px solid ${palette.rule}`, background: palette.panel, padding:'24px 28px', marginBottom: 24}}>
              <Mono palette={palette} size="small" style={{color: palette.accent, letterSpacing:'0.12em', textTransform:'uppercase', fontWeight:500}}>On the IAB question</Mono>
              <Body palette={palette} size="body" style={{color: palette.ink, fontSize: 24, lineHeight: 1.4, marginTop: 12}}>
                The IETF/IAB aren't currently hosting a fact-checking WG — their remit is transport and architecture, not editorial content. Closest IETF-adjacent work is SCITT (Supply Chain Integrity, Transparency &amp; Trust) for signed statements — worth tracking, but off-domain.
              </Body>
            </div>
            <div style={{border:`1px solid ${palette.rule}`, background: palette.panel, padding:'24px 28px'}}>
              <Mono palette={palette} size="small" style={{color: palette.accent, letterSpacing:'0.12em', textTransform:'uppercase', fontWeight:500}}>Foundations we can reuse, now</Mono>
              <div style={{display:'grid', gap: 10, marginTop: 14}}>
                {[
                  ['X.509 / COSE signing', 'already under C2PA — reuse the trust list + signing stack'],
                  ['IPFS / content-addressing', 'every major web3 fact-check project already uses it'],
                  ['libp2p / GossipSub', 'battle-tested P2P layer (used by Ethereum, Filecoin)'],
                  ['DID Core + VC Data Model', 'validator identity without inventing a PKI'],
                  ['ClaimReview JSON-LD', 'extend it — don\'t replace it'],
                ].map(([k,v]) => (
                  <div key={k} style={{display:'grid', gridTemplateColumns:'260px 1fr', alignItems:'baseline', padding:'8px 0', borderBottom:`1px dashed ${palette.rule}`}}>
                    <Mono palette={palette} size="small" style={{color: palette.accent, fontSize: 18}}>{k}</Mono>
                    <span style={{fontSize: 20, color: palette.ink, lineHeight: 1.35}}>{v}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Stage>
    </Slide>
  );
}

window.__priorArtSlides = [SPriorArtSection, SPriorArtMap, SPriorArtGap, SPriorArtStandardsBodies];
