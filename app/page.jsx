import Hero from "./Hero";
import Work from "./Work";
import D from "./data";
import { Header, Contact } from "./Controls";
import { Arrow, Footer } from "./Brand";
import Recognition from "./Recognition";
import Layers from "./Layers";

function Notes({ items }) {
  return (
    <ol className="notes">
      {items.map(([name, text, extra]) => (
        <li key={name}>
          <strong>{name}</strong>
          <div>
            {text}
            {extra && <p>{extra}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}
export default function Home() {
  return (
    <div id="top">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Work />
        <section id="about" className="wrap block split">
          <div>
            <h2>About me</h2>
            <img
              className="portrait"
              alt="Joever Sayson"
              width="480"
              height="379"
              src="/assets/images/profile/Prof-hero.webp"
              loading="lazy"
            />
          </div>
          <div className="bio">
            <h3>
              I’m Joever, a computer engineering graduate from General Santos
              City.
            </h3>
            <p>
              I studied at Holy Trinity College of General Santos City and
              started freelancing in 2023. Today I maintain a hospital records
              system and build web and mobile apps for clients.
            </p>
            <p>
              My favorite projects connect code with the physical world. For my
              thesis, my team and I built a system that checks banana plants for
              disease and controls a sprayer.
            </p>
            <div className="actions">
              <a
                href="/assets/docs/Joever_Sayson_Resume.pdf"
                download
                className="under"
              >
                Download résumé <Arrow direction="download" />
              </a>
              <a href="https://github.com/saysonjoever9" className="under">
                GitHub <Arrow />
              </a>
            </div>
            <details id="expertise">
              <summary>Skills and tools</summary>
              <Notes items={D.expertise} />
              <h4>Hardware</h4>
              <Notes items={D.hardware} />
              <p>
                I use ChatGPT, GitHub Copilot and Claude for debugging,
                refactoring and design. I review and test the code before
                delivery.
              </p>
            </details>
          </div>
        </section>
        <section className="wrap block split" id="experience">
          <h2>Experience</h2>
          <div>
            {D.experience.map(([when, role, org, text]) => (
              <details className="job" key={role}>
                <summary>
                  <span>
                    <small>{when}</small>
                    {role}
                    <span className="org">{org}</span>
                  </span>
                </summary>
                <p>{text}</p>
              </details>
            ))}
          </div>
        </section>
        <Recognition />
        <section className="wrap block split" id="services">
          <div>
            <h2>Services</h2>
            <p className="lede">
              I work directly with you from the first conversation through
              testing and support.
            </p>
            <Layers />
          </div>
          <div>
            {D.services.map((s, i) => (
              <details key={s.name} className="service">
                <summary>
                  <span>
                    <small>{i + 1}</small>
                    {s.name}
                  </span>
                </summary>
                <p>{s.solves}</p>
                <h4>Who it’s for</h4>
                <p>{s.who}</p>
                <h4>What you get</h4>
                <p>{s.delivers}</p>
                <p>{s.benefit}</p>
                <a
                  className="under svc-link"
                  href="#contact"
                  data-service={s.name}
                >
                  Discuss this service <Arrow />
                </a>
              </details>
            ))}
            <details id="process">
              <summary>How I work</summary>
              <Notes items={D.process} />
            </details>
            <details id="engagement">
              <summary>Pricing and project scope</summary>
              <p>
                I quote each project based on scope and timeline. Here are a few
                ways we can work together.
              </p>
              <Notes items={D.engage} />
              <h4>Getting an estimate</h4>
              <Notes items={D.estimate} />
            </details>
          </div>
        </section>
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
