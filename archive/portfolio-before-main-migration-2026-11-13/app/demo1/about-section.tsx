import Image from "next/image";

export default function AboutSection() {
  return <main className="story-about-main story-about-container" id="about" aria-labelledby="story-about-heading">
    <div className="story-about-heading-block"><p className="story-about-eyebrow">The person behind the code</p><h1 id="story-about-heading" tabIndex={-1}>Hi, I’m Vivekananda<span>.</span></h1></div>
    <section className="story-about-introduction" aria-labelledby="story-about-intro-title">
      <figure className="story-about-photo"><div className="story-about-photo-image"><Image src="/vivekananda-cutout.png" alt="Vivekananda smiling in a tan sweatshirt" fill sizes="(max-width: 767px) 85vw, 370px" /></div><figcaption>Vivekananda Pottabathini</figcaption></figure>
      <div className="story-about-intro-copy">
        <h2 id="story-about-intro-title">Curious by nature.<br/>Hands-on by choice.</h2>
        <p className="story-about-lead">I’m a developer studying Computer Science &amp; AI at Newton School of Technology, Rishihood University.</p>
        <p>I enjoy understanding how things work, asking questions, and turning ideas into something useful. I like being involved from the first conversation to the final details, and taking responsibility for what I build.</p>
        <p>Away from the laptop, cricket has been a big part of my life. I’ve played in 20+ tournaments across India and Sri Lanka, including the Hyderabad Cricket Association’s A2 and A3 Division Leagues. It’s taught me patience, teamwork, and the habit of showing up.</p>
        <p className="story-about-personal-note">A builder at heart. A cricketer, always.</p>
      </div>
    </section>
  </main>;
}
