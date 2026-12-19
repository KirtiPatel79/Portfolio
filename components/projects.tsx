"use client"

import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { GradientBorderCard } from "@/components/ui/gradient-border-card"
import { Github, ExternalLink, Globe } from "lucide-react"
import Link from "next/link"
import { trackCustomButton } from "@/lib/click_analytics"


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
    <section id="projects" className="py-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <SectionHeader title="Projects" description="Things I have built with modern tools and a focus on user experience." align="center" />

        <div className="grid gap-10">
          {projects.map((project, index) => (
            <GradientBorderCard key={index} animate className="overflow-hidden">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="grid md:grid-cols-2 gap-6 overflow-hidden group"
            >
              <div className="overflow-hidden relative h-[300px] md:h-full border-b md:border-b-0 md:border-r">
                <Image
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              <div className="p-6 space-y-4">
                <h3 className="text-xl font-bold">{project.title}</h3>
                <p className="text-muted-foreground">{project.description}</p>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, idx) => (
                    <Badge key={idx} variant="secondary">
                      {tag}
                    </Badge>
                  ))}
                </div>

                <div className="space-y-2">
                  <h4 className="font-semibold">Key Features:</h4>
                  <ul className="list-disc pl-5 space-y-1">
                    {project.features.map((feature, idx) => (
                      <li key={idx} className="text-sm">
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex gap-3 pt-2">
                  <Button size="sm" onClick={() => trackCustomButton(`Project: ${project.title} - Live Demo`)} >
                    <Link
                      href={project.demoUrl}
                      className="flex items-center"
                      target="_blank"
                    >
                      <ExternalLink className="mr-2 h-4 w-4" /> Live
                    </Link>
                  </Button>
                  {
                    project.extensionurl && (
                      <Button size="sm" variant="default" onClick={() => trackCustomButton(`Project: ${project.title} - Chrome Extension`)}>
                        <Link
                          href={project.extensionurl}
                          className="flex items-center"
                          target="_blank"
                        >
                          <Globe className="mr-2 h-4 w-4" /> Chrome Extension
                        </Link>
                      </Button>
                    )
                  }
                  {
                    project.githubUrl && (
                      <Button size="sm" variant="outline">
                        <Link
                          href={project.githubUrl}
                          className="flex items-center"
                          target="_blank"
                        >
                          <Github className="mr-2 h-4 w-4" /> Code
                        </Link>
                      </Button>
                    )
                  }
                </div>
              </div>
            </motion.div>
            </GradientBorderCard>
          ))}
        </div>
      </motion.div>
    </section>
  )
}