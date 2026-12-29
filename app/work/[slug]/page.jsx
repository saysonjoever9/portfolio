import { Header } from "../../Controls";
import { Footer, Arrow } from "../../Brand";
import Cover from "../../Cover";
import { projects } from "../../projects";
export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}
async function projectFor(params) {
  const { slug } = await params;
  return projects.find((p) => p.slug === slug);
}
export async function generateMetadata({ params }) {
  const p = await projectFor(params),
    title = p.name + " — Joever Sayson",
    url = "/work/" + p.slug + "/";
  return {
    title,
    description: p.description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description: p.description,
      url,
      images: [p.image || "/assets/images/brand/share.png"],
    },
  };
}
export default async function Project({ params }) {
  const p = await projectFor(params),
    next = projects[(projects.indexOf(p) + 1) % projects.length];
  return (
    <div id="top">
      <a className="skip" href="#study">
        Skip to case study
      </a>
      <Header detail />
      <main id="study" className="wrap study">
        <a className="back" href="/#projects">
          <Arrow direction="back" />
          All work
        </a>
        <div className="titleblock">
          <div>
            <span className="eyebrow">{p.type}</span>
            <h1>{p.name}</h1>
            <p>{p.description}</p>
          </div>
          <a className="btn" href={p.url} target="_blank" rel="noopener">
            Visit site <Arrow />
          </a>
        </div>
        <Cover project={p} large />
        <div className="studygrid">
          <aside>
            <h3>{p.slug === "fieldwork" ? "Disciplines" : "Tools"}</h3>
            <p>{p.stack.join(" · ")}</p>
            <h3>How it works</h3>
            <ol>
              {p.flow.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </aside>
          <div>
            <h2>The problem</h2>
            <p>{p.problem}</p>
            <h2>What I built</h2>
            <p>{p.solution}</p>
            {p.role && (
              <>
                <h2>My contribution</h2>
                <ul>
                  {p.role.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </>
            )}
            {p.outcome && <p className="outcome">{p.outcome}</p>}
            <a
              className="under"
              href={"/?service=" + encodeURIComponent(p.svc) + "#contact"}
            >
              Discuss a similar project <Arrow />
            </a>
          </div>
        </div>
        <a className="next" href={"/work/" + next.slug + "/"}>
          <span className="eyebrow">Next project</span>
          <h2>
            {next.name} <Arrow direction="next" />
          </h2>
        </a>
      </main>
      <Footer />
    </div>
  );
}
