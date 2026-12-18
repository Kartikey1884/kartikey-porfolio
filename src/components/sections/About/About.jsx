
import "./About.css";
import SectionHeading from "../../layout/sectionHeading/sectionHeading";

function About() {
  return (
    <section id="about" className="about">
      <div className="about__container">
        <SectionHeading
          eyebrow="About"
          title="A little about me"
          description="I'm an AI/ML Developer focused on building practical AI applications and backend systems. I enjoy working with LLMs, designing APIs, and turning ideas into reliable software."
        />

        <div className="about__highlights">
          <article className="about__highlight">
            <h3>AI / ML</h3>
            <p>
              Working with LLMs, RAG pipelines, embeddings, and AI agents
              to build applications that solve real problems.
            </p>
          </article>

          <article className="about__highlight">
            <h3>Backend Engineering</h3>
            <p>
              Building APIs and real-time applications with FastAPI,
              WebSockets, databases, and backend integrations.
            </p>
          </article>

          <article className="about__highlight">
            <h3>Full-Stack Development</h3>
            <p>
              Connecting frontend interfaces with backend services
              to create complete, usable applications.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

export default About;
