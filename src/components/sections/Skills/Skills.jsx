
import "./Skills.css";
import skills from "../../../data/skills";
import SectionHeading from "../../layout/sectionHeading/sectionHeading";

function Skills() {
  return (
    <section id="skills" className="skills">
      <div className="skills__container">
        <SectionHeading
          eyebrow="Skills"
          title="Technologies I work with"
          description="My technical toolkit spans AI/ML development, backend engineering, and the tools I use to build and integrate applications."
        />

        <div className="skills__categories">
          {skills.map((skill) => (
            <article
              className="skills__category"
              key={skill.category}
            >
              <h3>{skill.category}</h3>

              <div className="skills__technologies">
                {skill.technologies.map((technology) => (
                  <span
                    className="skills__technology"
                    key={technology}
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
