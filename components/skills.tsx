"use client"

import { FaBootstrap, FaCss3, FaGitAlt, FaGithub, FaHtml5, FaJs, FaReact } from "react-icons/fa";
import { SiGraphql, SiJquery, SiSass,SiPostgresql,SiUmbraco,SiSourcetree,SiBitbucket,SiJira  } from "react-icons/si";
import { RiNextjsFill, RiTailwindCssFill } from "react-icons/ri";
import { DiVisualstudio } from "react-icons/di";
import { IoLogoFigma } from "react-icons/io5";

const skillCategories = [
  {
    title: "Languages",
    skills: [
      { name: "HTML", icon: <FaHtml5 className="text-orange-500" /> },
      { name: "CSS", icon: <FaCss3 className="text-blue-500" /> },
      { name: "JavaScript", icon: <FaJs className="text-yellow-400" /> },
      { name: "SQL", icon: <SiPostgresql  className="text-blue-600"/> },
      { name: "GraphQL", icon: <SiGraphql className="text-pink-500" /> },
    ],
  },
  {
    title: "Frameworks/Libraries",
    skills: [
      { name: "ReactJS", icon: <FaReact className="text-blue-500" /> },
      { name: "NextJS", icon: <RiNextjsFill className="text-black dark:text-white" /> },
      { name: "jQuery", icon: <SiJquery className="text-blue-600" /> },
      { name: "Tailwind CSS", icon: <RiTailwindCssFill className="text-cyan-400" /> },
      { name: "Bootstrap", icon: <FaBootstrap className="text-purple-500" /> },
      { name: "SCSS/SASS", icon: <SiSass className="text-pink-500" /> },
      { name: "Umbraco CMS", icon: <SiUmbraco  className="text-blue-600" /> },
    ],
  },
  {
    title: "Development Tools",
    skills: [
      { name: "Git", icon: <FaGitAlt className="text-orange-600" /> },
      { name: "GitHub", icon: <FaGithub className="text-black dark:text-white" /> },
      { name: "Sourcetree", icon: <SiSourcetree  className="text-blue-600 "/> },
      { name: "Bitbucket", icon: <SiBitbucket className="text-blue-600"/> },
      { name: "Visual Studio", icon: <DiVisualstudio className="text-purple-500" /> },
      { name: "JIRA", icon: <SiJira className="text-blue-600"/> },
      { name: "Figma", icon: <IoLogoFigma className="text-purple-600" /> },
    ],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="border-t py-16 sm:py-20">
      <h2 className="text-3xl font-semibold tracking-tight">Technical skills</h2>
      <p className="mt-2 text-muted-foreground">Tools I use across my work.</p>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {skillCategories.map((category) => (
          <div key={category.title} className="border-t pt-4">
            <h3 className="mb-4 font-semibold">{category.title}</h3>
            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <span key={skill.name} className="inline-flex items-center gap-2 rounded-md border bg-muted/40 px-2.5 py-1.5 text-sm">
                  {skill.icon}{skill.name}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}