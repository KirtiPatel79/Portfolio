"use client"

import { SectionHeader } from "@/components/ui/section-header"
import { Code, Database } from "lucide-react"

const experiences = [
  {
    title: "Frontend Developer",
    company: "Digiwhiz",
    period: "Feb 2024 - Mar 2025",
    location: "Ahmedabad",
    type: "Full-time",
    responsibilities: [
      "Translated Figma designs into responsive landing pages, ensuring a seamless user interface.",
      "Led the migration of the company's main internal project from SCSS/SASS and Bootstrap to Tailwind CSS, improving code maintainability and modernizing the tech stack.",
      "Built scalable and accessible UI components with Tailwind CSS, enabling faster development cycles.",
      "Implemented data fetching strategies with GraphQL within the Next.js environment, optimizing for performance and data integrity.",
    ],
    skills: ["Next.js", "ReactJS", "JavaScript", "TailwindCSS", "GraphQL", "jQuery", "Umbraco", "SCSS/SASS"],
    icon: <Code className="h-5 w-5" />,
  },
  {
    title: "SQL Developer Intern",
    company: "Psyliq",
    period: "Dec 2023 - Jan 2024",
    location: "Remote",
    type: "Internship",
    responsibilities: [
      "Exhibited strong analytical skills, problem-solving abilities, focusing on mastery of fundamental concepts.",
      "Mastered DDL for precise database design and DML for effective data interaction.",
      "Recognized the importance of SQL skills in data analytics.",
    ],
    skills: ["JavaScript", "jQuery", "SQL"],
    icon: <Database className="h-5 w-5" />,
  },
]

export default function Experience() {
  return (
    <section id="experience" className="border-t py-16 sm:py-20">
      <SectionHeader title="Professional experience" description="My work in frontend development and SQL." />
      <div className="divide-y border-y">
        {experiences.map((exp) => (
          <article key={exp.company} className="grid gap-4 py-7 md:grid-cols-[190px_1fr]">
            <div className="text-sm text-muted-foreground">
              <p>{exp.period}</p>
              <p className="mt-1">{exp.location}</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold tracking-tight">{exp.title}</h3>
              <p className="mt-1 text-muted-foreground">{exp.company} · {exp.type}</p>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-muted-foreground">
                {exp.responsibilities.map((responsibility) => <li key={responsibility}>{responsibility}</li>)}
              </ul>
              <div className="mt-4 flex flex-wrap gap-2">
                {exp.skills.map((skill) => <span key={skill} className="rounded-md bg-muted px-2 py-1 text-xs">{skill}</span>)}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}