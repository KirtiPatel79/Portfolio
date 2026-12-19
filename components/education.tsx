"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Calendar, Award, MapPin } from "lucide-react"

const education = [
  {
    institution: "Technische Universität Ilmenau",
    logo: "/tu-ilmenau-square.png",
    degree: "M.Sc. Research in Computer and Systems Engineering",
    period: "Oct 2026 - Now",
    location: "Ilmenau, Germany",
  },
  {
    institution: "Parul University",
    logo: "/parul-square.webp",
    degree: "Bachelor of Technology in Information Technology",
    period: "Oct 2020 - May 2024",
    gpa: "CGPA: 7.93/10",
    location: "Vadodara, Gujarat",
  },
]

export default function Education() {
  return (
    <section id="education" className="py-20">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Education &amp; Learning</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            My academic foundation and continuous learning journey in technology
          </p>
        </div>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {education.map((edu, index) => (
            <motion.article key={edu.institution}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-card border rounded-2xl p-4 sm:p-6 lg:p-8 shadow-sm hover:shadow-lg transition-shadow">
              <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-center sm:gap-6">
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-border sm:h-24 sm:w-24">
                  <Image src={edu.logo} alt={edu.institution + " logo"} width={320} height={320}
                    className="h-full w-full object-cover" />
                </div>
                <div className="text-center sm:text-left">
                  <h3 className="text-xl sm:text-2xl font-bold mb-2">{edu.institution}</h3>
                  <p className="text-base sm:text-lg text-muted-foreground">{edu.degree}</p>
                  <div className="mt-3 flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground sm:justify-start">
                    <span className="flex items-center gap-2"><Calendar className="h-4 w-4" />{edu.period}</span>
                    <span className="flex items-center gap-2"><MapPin className="h-4 w-4" />{edu.location}</span>
                    {edu.gpa && <span className="flex items-center gap-2"><Award className="h-4 w-4" />{edu.gpa}</span>}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
