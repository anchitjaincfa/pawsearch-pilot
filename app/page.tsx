import { demoCases, ownerStates } from "@/lib/demo-data";

function AlertCard({ item }: { item: (typeof demoCases)[number] }) {
  return <article className="card">
    <div className={`alert-image ${item.tone}`} aria-hidden="true">{item.emoji}</div>
    <span className="badge lost">● LOST PET</span>
    <h3>{item.name}</h3>
    <p className="mini">{item.kind}</p>
    <p className="meta">Last seen near {item.area}</p>
    <p className="mini">{item.trait} · Reported {item.reported}</p>
    <div className="actions"><a className="button ghost" href="#owner">View case</a><span className="badge safe">SAFE SIGHTING ONLY</span></div>
  </article>;
}

export default function Home() {
  return <main id="top">
    <section className="shell hero">
      <div>
        <p className="eyebrow">COMMUNITY MISSING-PET PILOT</p>
        <h1>Bring a whole neighborhood into the search—calmly.</h1>
        <p className="lede">PawSearch is a safety-first workflow for lost-pet cases: owners share only what is needed, a human dispatcher reviews each request, and qualified local pilots can log a search plan. This screen is a private, simulated prototype.</p>
        <div className="actions"><a className="button" href="#report">Create a simulated case</a><a className="button secondary" href="#alerts">Explore active cases</a></div>
        <div className="notice"><span aria-hidden="true">⚠</span><span><strong>Not a response service.</strong> No dispatch, drone flight, payment, SMS, tracking, or emergency outreach can occur from this prototype. If there is immediate danger, contact local emergency services.</span></div>
      </div>
      <aside className="hero-card" aria-label="Example simulated case">
        <span className="badge demo">PILOT DEMO</span>
        <div className="pet-orb" aria-hidden="true">🐈</div>
        <div className="float-card"><span className="badge lost">● LOST PET</span><h3>Luna</h3><span className="meta">Approximate area: Dolores Park</span><p className="mini">Human review required before any pilot can see a task.</p></div>
      </aside>
    </section>

    <section className="section alt" aria-labelledby="principles-title"><div className="shell">
      <div className="section-head"><div><p className="eyebrow">GUARDRAILS, NOT GIMMICKS</p><h2 id="principles-title">Built for an anxious moment.</h2></div><p className="section-copy">Every journey makes the constraint clear: exact addresses stay hidden, actions require human review, and no UI claim implies real-world coverage.</p></div>
      <div className="grid three grid"><div className="card"><span className="badge safe">▣ PRIVACY FIRST</span><h3>Approximate areas only</h3><p>Public detail never includes a home address, owner contact, or live location.</p></div><div className="card"><span className="badge pending">◷ HUMAN REVIEW</span><h3>No automatic matching</h3><p>A dispatcher must approve every simulated assignment and alert radius.</p></div><div className="card"><span className="badge lost">! SAFE HELP ONLY</span><h3>Don’t chase a pet</h3><p>Observe from distance, note direction and landmark, then share a broad-area sighting.</p></div></div>
    </div></section>

    <section id="alerts" className="section"><div className="shell">
      <div className="section-head"><div><p className="eyebrow">SIMULATED CASE DIRECTORY</p><h2>Active nearby alerts</h2><p className="section-copy">Fictional pilot cases in a deliberately broad Bay Area service zone.</p></div><a className="button ghost" href="#report">Report a missing pet</a></div>
      <div className="grid">{demoCases.map((item) => <AlertCard key={item.name} item={item} />)}</div>
    </div></section>

    <section id="report" className="section alt"><div className="shell form-card">
      <p className="eyebrow">OWNER INTAKE · SIMULATED</p><h2>Create a missing-pet case</h2><p className="section-copy">A real release would require phone verification, consent, and a dispatcher review. This prototype stores nothing and sends nothing.</p>
      <div className="card"><div className="stepper" aria-label="Step 1 of 4"><span className="on"/><span/><span/><span/></div><form><div className="grid two"><label className="field">Pet name <input placeholder="e.g. Luna" aria-required="true" /></label><label className="field">Species <select defaultValue=""><option value="" disabled>Select one</option><option>Cat</option><option>Dog</option><option>Other</option></select></label></div><label className="field">Approximate last-seen neighborhood <input placeholder="Never enter a street address" /></label><label className="field">Behavior and safety notes <textarea placeholder="Example: shy around strangers; please do not chase." /></label><div className="notice"><span aria-hidden="true">🔒</span><span><strong>Location privacy protected.</strong> A production workflow would collect only a broad area for public display and keep private contact data out of the alert.</span></div><div className="actions"><button className="button" type="button" disabled aria-disabled="true" title="Prototype only — no action is sent">Continue in simulated flow</button><span className="badge demo">NO DATA IS SAVED</span></div></form></div>
    </div></section>

    <section id="owner" className="section"><div className="shell role-grid"><div>
      <p className="eyebrow">OWNER CASE TRACKER</p><h2>Luna’s calm, plain-language update.</h2><p className="section-copy">The state seen by an owner must never over-promise. This simulated case tells the truth even when coverage is unavailable.</p>
      <ul className="timeline">{ownerStates.map(([title, description, state]) => <li key={title}><span className={`dot ${state === "wait" ? "wait" : state === "muted" ? "muted" : ""}`} aria-hidden="true"/><div><strong>{title}</strong><p className="mini">{description}</p></div></li>)}</ul>
    </div><aside className="case-panel"><span className="badge pending">COVERAGE REVIEW</span><h3>What this means</h3><p>A human dispatcher may determine there is no pilot-program coverage. There is no estimate, guarantee, or automatic response.</p><a className="button" href="#neighbors">Preview community alert rules</a></aside></div></section>

    <section id="pilot" className="section alt"><div className="shell role-grid"><div>
      <p className="eyebrow">PILOT WORKSPACE · MOBILE-FIRST</p><h2>Qualified pilot task board.</h2><p className="section-copy">In production, only pre-vetted pilots with a current eligibility record would see a proposed task. This is a visual walkthrough only.</p>
      <div className="card"><div style={{display:"flex",justifyContent:"space-between",gap:"1rem"}}><div><span className="badge pending">PROPOSED TASK</span><h3>Luna · broad search area</h3><p className="meta">Dolores Park area · 0.8 mi privacy-limited zone</p></div><span className="badge demo">MOCK</span></div><ul className="list"><li><strong>1. Review safety brief</strong><br/><span className="mini">No trespass, no flight representation, no direct owner contact.</span></li><li><strong>2. Accept only if available</strong><br/><span className="mini">A human dispatcher must record the decision.</span></li><li><strong>3. Log outcome clearly</strong><br/><span className="mini">Sighting, no sighting, or unable to search—never let a case silently time out.</span></li></ul><div className="actions"><button type="button" className="button" disabled aria-disabled="true" title="Prototype only — no action is sent">Simulate accept</button><button type="button" className="button ghost" disabled aria-disabled="true" title="Prototype only — no action is sent">Simulate unable to search</button></div></div>
    </div><div className="map" role="img" aria-label="Text equivalent: approximate Dolores Park area with a broad simulated search zone. Exact locations are hidden."><span className="ring"/><span className="pin"/></div></div></section>

    <section id="command" className="section"><div className="shell"><div className="section-head"><div><p className="eyebrow">DISPATCHER COMMAND CENTER</p><h2>Human approval is the product.</h2><p className="section-copy">A single operating view makes review gates, ownership, and audit events obvious—rather than hiding automation behind a polished map.</p></div><span className="badge demo">DEMO DATA ONLY</span></div><div className="grid three grid"><div className="card"><span className="badge pending">01 REVIEW</span><h3>New case: Luna</h3><p>Consent checked · Report completeness needs review · no pilot has been notified.</p><button type="button" className="button ghost" disabled aria-disabled="true" title="Prototype only — no action is sent">Open review checklist</button></div><div className="card"><span className="badge active">02 MATCH PROPOSAL</span><h3>One eligible pilot</h3><p>Suggested from a mock list. Dispatcher must approve or reject before a task is visible.</p><button type="button" className="button ghost" disabled aria-disabled="true" title="Prototype only — no action is sent">Review proposal</button></div><div className="card"><span className="badge safe">03 AUDIT TRAIL</span><h3>Every transition recorded</h3><p><strong>Example 14:22</strong> Demo dispatcher marked coverage review pending.<br/><strong>Example 14:24</strong> Simulated neighbor radius held for approval.</p><button type="button" className="button ghost" disabled aria-disabled="true" title="Prototype only — no action is sent">View event history</button></div></div></div></section>

    <section id="neighbors" className="section alt"><div className="shell role-grid"><div><p className="eyebrow">NEIGHBOR ALERTS · OPT-IN ONLY</p><h2>Useful without exposing anyone.</h2><p className="section-copy">An opt-in alert would show a pet photo, broad neighborhood, and safe-sighting guidance—never a private phone number, precise pin, or automatic request for help.</p><div className="card"><span className="badge safe">OPT-IN PREVIEW</span><h3>Missing cat near Dolores Park area</h3><p>Orange tabby, shy around strangers. If you see this pet, do not chase. Note a broad area and direction of travel from a safe distance.</p><div className="actions"><button type="button" className="button" disabled aria-disabled="true" title="Prototype only — no action is sent">Preview simulated opt-in</button><button type="button" className="button ghost" disabled aria-disabled="true" title="Prototype only — no action is sent">Preview one-tap opt-out</button></div><p className="mini">Pilot policy: at most 2 simulated neighborhood notices per week. No marketing consent is bundled with safety alerts.</p></div></div><aside className="card"><span className="badge lost">DO NOT CHASE</span><h3>Spot Luna? Help safely.</h3><ul className="list"><li>Keep a safe distance; frightened pets can run or react unpredictably.</li><li>Do not corner, block, or attempt capture.</li><li>Note time, broad location, and direction of travel.</li><li>Only call emergency services when people or animals face immediate danger.</li></ul><p className="mini">This pilot shows intentionally approximate areas to protect everyone’s privacy.</p></aside></div></section>
  </main>;
}
