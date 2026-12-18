
import "./hero.css";
import profile from "../../../data/profile";

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero__container">
        <div className="hero__content">
          <p className="hero__greeting">
            Hello, I'm {profile.name}
          </p>

          <h1 className="hero__role">
            {profile.role}
          </h1>

          <p className="hero__description">
            I build AI-powered applications and backend systems,
            with a focus on LLM integrations, AI agents, APIs
            and real-time applications.
          </p>

          <p className="hero__technologies">
            Python <span>·</span> FastAPI <span>·</span> LLMs
            <span> · </span> RAG <span>·</span> WebSockets
            <span> · </span> React
          </p>

          <div className="hero__actions">
            <a
              href="#projects"
              className="hero__button hero__button--primary"
            >
              Explore Projects <span aria-hidden="true">↗</span>
            </a>

            <a
              href={profile.resume}
              className="hero__button hero__button--secondary"
              target="_blank"
              rel="noopener noreferrer"
            >
              View Resume
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
