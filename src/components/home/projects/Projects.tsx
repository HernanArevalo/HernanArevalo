import Image from "next/image";
import { FaGithub } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";
import { Wrapper } from "../../shared/wrapper";
import Heading from "../../shared/heading/Heading";
import { caseStudy, moreProjects, projects } from "@/constants/projects";

const Stack = ({ items }: { items: string[] }) => (
  <ul className="flex flex-wrap gap-2">
    {items.map((item) => (
      <li key={item} className="text-sm text-secondary-text border border-primary-white/10 rounded-md px-2 py-1">
        {item}
      </li>
    ))}
  </ul>
);

const Links = ({ name, link, githubLink }: { name: string; link?: string; githubLink?: string }) => {
  const className =
    "inline-flex items-center gap-2 py-2 font-medium text-primary-white hover:text-primary-green transition-colors duration-200";
  return (
    <div className="flex flex-wrap gap-x-6">
      {link && (
        <a href={link} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${name}`} className={className}>
          <FiExternalLink size={18} /> Visit
        </a>
      )}
      {githubLink && (
        <a href={githubLink} target="_blank" rel="noopener noreferrer" aria-label={`Code of ${name}`} className={className}>
          <FaGithub size={18} /> Code
        </a>
      )}
    </div>
  );
};

const Projects = () => (
  <Wrapper>
    <section id="portfolio" className="w-full px-3 lg:px-0 pt-28 pb-20">
      <div className="flex flex-col items-center">
        <Heading tag="p" text="Portfolio" styleType="h1" />
        <Heading tag="h2" text="Software that people use" styleType="h2" maxWidth="1000px" />
      </div>

      <article className="mt-10 xl:mt-16 rounded-2xl border border-primary-white/10 bg-primary-gray overflow-hidden">
        <div className="grid lg:grid-cols-2">
          <Image
            src={caseStudy.image}
            alt="Screens of the Oeste Gafas sales and stock platform"
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="w-full h-full max-h-[320px] lg:max-h-none object-cover"
          />
          <div className="p-5 md:p-8 xl:p-10 flex flex-col gap-5">
            <h3 className="text-2xl xl:text-3xl font-semibold">{caseStudy.name}</h3>
            <p className="text-lg text-secondary-text">{caseStudy.problem}</p>
            <p className="text-lg text-secondary-text">{caseStudy.solution}</p>
            <dl className="grid grid-cols-3 gap-4">
              {caseStudy.results.map(({ value, label }) => (
                <div key={label} className="flex flex-col-reverse justify-end">
                  <dt className="text-sm md:text-base text-secondary-text">{label}</dt>
                  <dd className="text-2xl md:text-4xl font-semibold text-primary-green">{value}</dd>
                </div>
              ))}
            </dl>
            <Stack items={caseStudy.stack} />
            <Links {...caseStudy} />
          </div>
        </div>
        <div className="border-t border-primary-white/10 p-5 md:p-8 xl:p-10">
          <h4 className="text-lg font-semibold mb-5">What happens when a web order comes in</h4>
          <ol className="grid gap-6 md:grid-cols-4">
            {caseStudy.flow.map(({ title, detail }, index) => (
              <li key={title} className="border-l-2 md:border-l-0 md:border-t-2 border-primary-green pl-4 md:pl-0 md:pt-4">
                <p className="font-semibold">
                  {index + 1}. {title}
                </p>
                <p className="text-secondary-text mt-1">{detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </article>

      <div className="grid md:grid-cols-2 gap-x-10 gap-y-14 mt-14">
        {projects.map((project) => (
          <article key={project.name} className="flex flex-col gap-3 md:last:odd:col-span-2">
            <div className="rounded-2xl overflow-hidden h-[240px] md:h-[300px] xl:h-[380px]">
              <Image
                src={project.image}
                alt={`Screens of ${project.name}`}
                sizes="(min-width: 768px) 50vw, 100vw"
                className="w-full h-full object-cover hover:scale-105 ease-in-out duration-500 transition-transform"
              />
            </div>
            <h3 className="text-2xl font-semibold mt-2">{project.name}</h3>
            <p className="text-lg text-secondary-text">{project.description}</p>
            <Stack items={project.stack} />
            <Links {...project} />
          </article>
        ))}
      </div>

      <h3 className="text-2xl font-semibold mt-20 mb-4">More automations and builds</h3>
      <ul className="border-t border-primary-white/10">
        {moreProjects.map((project) => (
          <li key={project.name} className="grid md:grid-cols-[1fr_auto] gap-x-8 gap-y-2 md:items-center py-6 border-b border-primary-white/10">
            <div className="flex flex-col gap-3">
              <h4 className="text-xl font-semibold">{project.name}</h4>
              <p className="text-secondary-text max-w-[700px]">{project.description}</p>
              <Stack items={project.stack} />
            </div>
            <Links {...project} />
          </li>
        ))}
      </ul>
    </section>
  </Wrapper>
);

export default Projects;
