import { Wrapper } from "../../shared/wrapper";
import Heading from "../../shared/heading/Heading";
import { experience } from "@/constants/experience";

const Experience = () => (
  <Wrapper>
    <section id="experience" className="w-full px-3 lg:px-0 py-24">
      <div className="flex flex-col items-center">
        <Heading tag="p" text="Experience" styleType="h1" />
        <Heading tag="h2" text="Where I've worked" styleType="h2" />
      </div>
      <ol className="mt-10 xl:mt-16">
        {experience.map(({ role, company, period, points }) => (
          <li
            key={role}
            className="grid md:grid-cols-[1fr_2fr] gap-x-10 gap-y-4 py-8 border-t border-primary-white/10"
          >
            <div>
              <h3 className="text-2xl font-semibold">{role}</h3>
              <p className="text-lg text-secondary-text">{company}</p>
              <p className="text-primary-green mt-1">{period}</p>
            </div>
            <ul className="list-disc pl-5 space-y-2 text-lg text-secondary-text marker:text-primary-green">
              {points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  </Wrapper>
);

export default Experience;
