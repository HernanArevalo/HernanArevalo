import Image from "next/image";
import { Wrapper } from "../../shared/wrapper";
import { skillGroups } from "@/constants/skills";

const Skills = () => (
  <Wrapper>
    <section id="skills" aria-label="Skills" className="grid md:grid-cols-2 gap-6 py-16 px-3 lg:px-0">
      {skillGroups.map(({ title, skills }) => (
        <div key={title} className="rounded-2xl border border-primary-white/10 p-5 xl:p-8">
          <h3 className="text-xl xl:text-2xl font-semibold mb-5">{title}</h3>
          <ul className="flex flex-wrap gap-3">
            {skills.map(({ name, icon }) => (
              <li key={name} className="flex items-center gap-2 bg-primary-white/5 rounded-lg px-3 py-2">
                {icon && <Image src={icon} alt="" className="w-6 h-6 object-contain" />}
                {name}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  </Wrapper>
);

export default Skills;
