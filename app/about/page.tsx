"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import CountUp from "react-countup";

import Circles from "@/components/Circles";
import { fadeIn } from "@/variants";

type AboutInfoItem = {
  title: string;
  stage?: string;
};

type AboutDataItem = {
  title: string;
  info: AboutInfoItem[];
};

const aboutData: AboutDataItem[] = [
  {
    title: "skills",
    info: [
      {
        title: "Frontend Development",
        stage: "React, Next.js, TypeScript, JavaScript",
      },
      {
        title: "UI Development",
        stage: "Tailwind CSS, shadcn/ui, Responsive Design",
      },
      {
        title: "Integration",
        stage: "REST API, WebSocket, Authentication",
      },
      {
        title: "Tools",
        stage: "Git, GitHub, Figma, Vercel",
      },
    ],
  },
  {
    title: "experience",
    info: [
      {
        title: "Frontend Developer - PT Altimeda Cipta Visitama",
        stage: "2023 - Present",
      },
      {
        title: "Freelance Web Developer - iSmart Inter Global",
        stage: "2024",
      },
      {
        title: "Talent Web Developer -  PT Supernova Palapa Nusantara",
        stage: "2021 - 2023",
      },
      {
        title: "Freelance Web Developer -  PT Reka Cipta Solusi",
        stage: "2020 - 2021",
      },
      {
        title: "Senior Web Developer - Moonlightech",
        stage: "2019 - Present",
      },
      {
        title: "Programmer - CV Venus Media Teknologi",
        stage: "2016 - 2019",
      },
      {
        title: "Junior Programmer - PT INDISMART CREATIVE IDEA",
        stage: "2015 - 2016",
      },
      {
        title: "Intern - Universitas Padjajaran Jatinangor",
        stage: "2015",
      },
    ],
  },
];

const About = () => {
  const [index, setIndex] = useState(0);

  return (
    <div className="h-full bg-primary/30 py-32 text-center xl:text-left">
      <Circles />

      <div className="container mx-auto h-full flex flex-col items-center xl:flex-row gap-x-6">
        <div className="flex-1 flex flex-col justify-center">
          <motion.h2
            variants={fadeIn("right", 0.2)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="h2"
          >
            Turning complex <span className="text-accent">ideas</span> into meaningful experiences.
          </motion.h2>
          <motion.p
            variants={fadeIn("right", 0.4)}
            initial="hidden"
            animate="show"
            className="max-w-2xl text-justify mx-auto xl:mx-0 mb-6 xl:mb-12 px-2 xl:px-0"
          >
            Over the years, I’ve worked on a variety of digital products, from enterprise systems and dashboards to POS, rostering, and business applications. I enjoy solving complex problems and transforming them into clean, intuitive, and scalable user experiences.
          </motion.p>

          <motion.div
            variants={fadeIn("right", 0.6)}
            initial="hidden"
            animate="show"
            className="hidden md:flex md:max-w-xl xl:max-w-none mx-auto xl:mx-0 mb-8"
          >
            <div className="flex flex-1 xl:gap-x-6">
              <div className="relative flex-1 after:w-px after:h-full after:bg-white/10 after:absolute after:top-0 after:right-0">
                <div className="text-2xl xl:text-4xl font-extrabold text-accent mb-2">
                  <CountUp start={0} end={5} duration={3} suffix="+" />
                </div>
                <div className="text-xs uppercase tracking-[1px] leading-[1.4] max-w-25">
                  Years of experience
                </div>
              </div>

              <div className="relative flex-1 after:w-px after:h-full after:bg-white/10 after:absolute after:top-0 after:right-0">
                <div className="text-2xl xl:text-4xl font-extrabold text-accent mb-2">
                  <CountUp start={0} end={20} duration={3} suffix="+" />
                </div>
                <div className="text-xs uppercase tracking-[1px] leading-[1.4] max-w-25">
                  Projects delivered
                </div>
              </div>

              <div className="relative flex-1 after:w-px after:h-full after:bg-white/10 after:absolute after:top-0 after:right-0">
                <div className="text-2xl xl:text-4xl font-extrabold text-accent mb-2">
                  <CountUp start={0} end={10} duration={3} suffix="+" />
                </div>
                <div className="text-xs uppercase tracking-[1px] leading-[1.4] max-w-25">
                  Technologies used
                </div>
              </div>

              <div className="relative flex-1">
                <div className="text-2xl xl:text-4xl font-extrabold text-accent mb-2">
                  ∞
                </div>
                <div className="text-xs uppercase tracking-[1px] leading-[1.4] max-w-25">
                  Passion for learning
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          variants={fadeIn("left", 0.4)}
          initial="hidden"
          animate="show"
          exit="hidden"
          className="flex flex-col w-full xl:max-w-[48%] h-120"
        >
          <div className="flex gap-x-4 xl:gap-x-8 mx-auto xl:mx-0 mb-4">
            {aboutData.map((item, itemI) => (
              <div
                key={itemI}
                className={`${
                  index === itemI &&
                  "text-accent after:w-full after:bg-accent after:transition-all after:duration-300"
                } cursor-pointer capitalize xl:text-lg relative after:w-8 after:h-0.5 after:bg-white after:absolute after:-bottom-1 after:left-0`}
                onClick={() => setIndex(itemI)}
              >
                {item.title}
              </div>
            ))}
          </div>

          <div className="py-2 xl:py-6 flex flex-col gap-y-2 xl:gap-y-4 items-center xl:items-start">
            {aboutData[index].info.map((item, itemI) => (
              <div
                key={itemI}
                className="flex-1 flex flex-col md:flex-row max-w-max gap-x-2 items-center text-center text-white/60"
              >
                <div className="font-light mb-2 md:mb-0">{item.title}</div>
                <div className="hidden md:flex">-</div>
                <div>{item.stage}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
