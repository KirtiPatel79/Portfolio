"use client"

import Image from "next/image"
import { SectionHeader } from "@/components/ui/section-header"
import { ExternalLink } from "lucide-react"

const projects = [
   {
    logo: "/",

  title: "TestiWall",
  description: "An online platform to collect, moderate, and embed customer testimonials on your website.",
  image: "/testiwall.jpg",
  tags: ["Next.js", "TypeScript", "Tailwind CSS","PostgreSQL", "Prisma"],
  demoUrl: "https://testiwall.kpatelx.in/",
  githubUrl: "",
  features: [
    "Collect testimonials via shareable forms with customizable fields",
    "Moderate and approve testimonials before they go live on the main website",
    "Embed testimonial walls or carousels on any site with theme and layout options",
    "Project-based organization with public testimonial feeds"
  ]
  },
  {
    logo: "/matchwize.svg",
    title: "Prompt Enhancer",
    description:
      "Transform your simple prompts into professional, comprehensive instructions that deliver better AI results",
    image: "/promptenhancer-kpatel-site.jpg",
    tags: ["Next.js", "Python", "FastAPI", "Tailwind CSS", "Gemini API", "Notion"],
    demoUrl: "https://promptenhancer.kpatelx.in/",
    githubUrl: "",
    extensionurl:"https://chromewebstore.google.com/detail/nlonkejlmohnncijcfdjfhjliajdbpgo?utm_source=item-share-cb",
    features: [
      "Gemini API integration for Prompt Enhancement according to the user's needs and role",
      "Integrated Notion as CMS for managing blogs and content",
    ],
  },
  {
    logo: "/",
    title: "Seculyzer",
    description:
      "An online platform to analyze your website's security posture, SEO performance, Social Previews, and vulnerabilities with our AI-powered analysis engine.",
    image: "/secureanalyzer-kpatel-site.jpg",
    tags: ["Next.js", "Typescript", "Tailwind CSS"],
    demoUrl: "https://secureanalyzer.kpatelx.in/",
    githubUrl: "",
    features: [

      "Comprehensive SEO audit with metadata, structure, and mobile optimization checks",
      "Deep scan for common web vulnerabilities and exposure risks",
      "See how your website appears when shared across different social media platforms and messaging apps",
    ],
  },
  // {
  //   logo: "/thankquizLogo.svg",
  //   title: "ThankQuiz",
  //   description:
  //     "A fully responsive quiz web application with OTP-based authentication and AI-generated questions.",
  //   image: "/thankquiz.webp",
  //   tags: ["ReactJS", "Redux", "Bootstrap", "Figma", "OpenAI API"],
  //   demoUrl: "https://thankquiz.com/",
  //   githubUrl: "",
  //   features: [
  //     "OTP-based mobile authentication via API",
  //     "Profile completion workflows with user data storage",
  //     "Dynamic question banks from OpenAI-powered backend",
  //     "Quiz history tracking for personalized experience",
  //     "Redux for state management of authentication and quiz progress",
  //   ],
  // },

]

export default function Projects() {
  return (
    <section id="projects" className="border-t py-16 sm:py-20">
      <SectionHeader title="Selected projects" description="Web applications I’ve built and shipped." />
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <article key={project.title} className="overflow-hidden rounded-xl border bg-card">
            <div className="relative aspect-[16/9] overflow-hidden border-b bg-muted">
              <Image src={project.image} alt={project.title + " preview"} fill
                sizes="(max-width: 768px) 100vw, 450px" className="object-cover" />
            </div>
            <div className="space-y-4 p-5 sm:p-6">
              <h3 className="text-xl font-semibold tracking-tight">{project.title}</h3>
              <p className="text-sm leading-6 text-muted-foreground">{project.description}</p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => <span key={tag} className="rounded-md bg-muted px-2 py-1 text-xs">{tag}</span>)}
              </div>
              <div className="flex flex-wrap gap-4 border-t pt-4 text-sm font-medium">
                <a href={project.demoUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:underline">
                  Live demo <ExternalLink className="h-4 w-4" />
                </a>
                {project.extensionurl && <a href={project.extensionurl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:underline">
                  Chrome extension <ExternalLink className="h-4 w-4" />
                </a>}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}