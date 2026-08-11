import Link from "next/link";
import { EditorMock, SiteFooter, SiteHeader } from "./site-components";

const features = [
  ["✦", "Smart cut", "Find the strongest moments and shape a clean first cut in seconds."],
  ["CC", "Auto captions", "Accurate, animated captions that keep every viewer in the story."],
  ["♪", "Sound made simple", "Clean dialogue, balance levels and land every cut on the beat."],
  ["◫", "Ready-made looks", "Start with polished titles, transitions and colour styles."],
];

export default function Home() {
  return <>
    <SiteHeader />
    <main>
      <section className="hero aurora-surface">
        <div className="aurora-glow" />
        <div className="hero-copy">
          <div className="eyebrow">✦ VIDEO EDITING, REIMAGINED</div>
          <h1>Create videos.<br/><span>Create anything.</span></h1>
          <p>A fast, friendly video editor that turns everyday footage into something worth sharing.</p>
          <div className="button-row"><Link className="button primary" href="/download">Download free <b>↗</b></Link><Link className="text-link" href="/features">Explore features <b>→</b></Link></div>
          <small>Free to try · Windows and macOS</small>
        </div>
        <div className="hero-product"><EditorMock /><div className="feature-float captions"><b>CC</b><span>Auto captions<small>Ready in seconds</small></span></div><div className="feature-float magic">✦ Magic cut</div></div>
      </section>

      <section className="proof-strip"><span>ONE TIMELINE. ZERO OVERWHELM.</span><div><b>4K</b> EXPORT</div><div><b>60+</b> FORMATS</div><div><b>AI</b> CAPTIONS</div><div><b>∞</b> IDEAS</div></section>

      <section className="section intro-section"><div className="section-kicker">MADE FOR MOMENTUM</div><h2>Everything you need.<br/><span>Nothing in your way.</span></h2><p>VYDE keeps professional-quality editing approachable. Trim a story, polish the sound, add captions and export—without wrestling with a complicated workspace.</p></section>

      <section className="feature-grid section">{features.map(([icon,title,body],i)=><article className={`feature-card card-${i+1}`} key={title}><div className="feature-icon">{icon}</div><h3>{title}</h3><p>{body}</p><Link href="/features">Learn more →</Link></article>)}</section>

      <section className="showcase section"><div className="showcase-copy"><div className="section-kicker">YOUR FLOW, FASTER</div><h2>A timeline that<br/><span>just makes sense.</span></h2><p>Drag, drop, trim and layer. The tools you use most stay close, while the clever stuff quietly handles the repetitive work.</p><ul><li>Frame-accurate trimming</li><li>Multi-track video and audio</li><li>One-click aspect ratios</li><li>Fast background rendering</li></ul><Link className="button primary" href="/features">See every feature</Link></div><div className="showcase-product"><EditorMock /></div></section>

      <section className="audience section"><div><div className="section-kicker">BUILT FOR REAL CREATORS</div><h2>From first clip<br/>to final cut.</h2></div><div className="audience-grid"><article><b>01</b><h3>Social creators</h3><p>Turn ideas into Shorts, Reels and TikToks while the moment is still fresh.</p></article><article><b>02</b><h3>YouTubers</h3><p>Shape longer stories with clean audio, confident pacing and a polished finish.</p></article><article><b>03</b><h3>Small teams</h3><p>Create product demos, explainers and campaign videos without a production studio.</p></article></div></section>

      <section className="cta-band"><div className="aurora-glow"/><div className="section-kicker">START WITH A BLANK TIMELINE</div><h2>Your next video<br/><span>starts here.</span></h2><p>Download VYDE for Windows or macOS and make your first cut.</p><Link className="button primary" href="/download">Download VYDE free <b>↗</b></Link></section>
    </main>
    <SiteFooter />
  </>;
}
