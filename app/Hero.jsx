import { Arrow } from "./Brand";
export default function Hero() {
  return (
    <section className="hero wrap" aria-label="Introduction">
      <div className="opening">
        <div className="status">
          <i />
          Available for work
        </div>
        <h1>
          Software
          <br />
          Engineer<span>.</span>
        </h1>
        <p>
          I’m <strong>Joever Sayson</strong>, a freelance developer in the
          Philippines. I build web and mobile apps, AI tools, and connected
          devices.
        </p>
        <div className="actions">
          <a className="btn" href="#projects">
            View my work <Arrow direction="down" />
          </a>
          <a
            className="resume"
            href="/assets/docs/Joever_Sayson_Resume.pdf"
            download
          >
            Résumé <Arrow direction="download" />
          </a>
        </div>
      </div>
      <img
        className="drawing day-art"
        src="/assets/images/profile/studio.png"
        width="1402"
        height="1122"
        fetchPriority="high"
        alt="Ink illustration of Joever coding at his desk in headphones"
      />
      <img
        className="drawing night-art"
        src="/assets/images/profile/studio-night.png"
        width="1402"
        height="1122"
        alt="Ink illustration of Joever coding at his desk in headphones"
      />
    </section>
  );
}
