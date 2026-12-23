import React from 'react';
import { Wrapper } from '../../shared/wrapper';
import Heading from '../../shared/heading/Heading';
import { IoCodeSlash } from "react-icons/io5";
import { PiLightbulb, PiSparkle } from "react-icons/pi";
import { BsDatabaseGear } from "react-icons/bs";

const Services = () => {
const services = [
  {
    icon: <PiLightbulb />,
    title: 'Workflow Automation',
    description:
      'I map repetitive tasks and automate them with n8n, webhooks and scripts, so data moves between your tools on its own.',
  },
  {
    icon: <PiSparkle />,
    title: 'AI Integration',
    description:
      'I add AI models to real processes and products, where they can read, classify or draft, and keep people in control.',
  },
  {
    icon: <BsDatabaseGear />,
    title: 'APIs & Integrations',
    description:
      'I connect systems with validated, authenticated APIs in Node.js and PostgreSQL that handle errors and duplicates.',
  },
  {
    icon: <IoCodeSlash />,
    title: 'Internal Tools',
    description:
      'I build dashboards and web apps with React and Next.js around the way your team already works.',
  },
];


    const ServiceCard = ({ icon, title, description }) => {
        return (
            <div className="pt-7 xl:pt-12 group px-4 py-4 xl:px-8 h-full rounded-2xl xl:rounded-2xl border hover:border-primary-white/20 ease-linear duration-200 transition-all border-primary-white/10">
                <div className="flex items-start gap-3 xl:gap-6">
                    <div className="text-2xl xl:text-4xl text-white mt-1 xl:mt-2 group-hover:animate-flip-twice">
                        {icon}
                    </div>
                    <div className='flex flex-col justify-start gap-5 items-start'>
                        <h3 className="text-[20px] xl:text-[30px] font-semibold text-white">
                            {title}
                        </h3>
                        <p className="xl:text-xl text-secondary-text xl:pr-6">
                            {description}
                        </p>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div id='services' className='div-container bg-primary-gray py-24'>
            <Wrapper>
                <div className='flex flex-col h-full justify-center items-center w-full px-3 xl:px-0'>
                    <Heading
                        tag="p"
                        text="What I do"
                        styleType="h1"
                    />
                    <Heading
                        tag="h2"
                        text="Less manual work, better systems"
                        styleType="h2"
                        maxWidth="1000px"
                    />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 xl:mt-20">
                        {services.map((service, index) => (
                            <ServiceCard
                                key={index}
                                icon={service.icon}
                                title={service.title}
                                description={service.description}
                            />
                        ))}
                    </div>
                </div>
            </Wrapper>
        </div>
    );
}

export default Services;
