import Image from "next/image"
import { SectionHeader } from "@/components/ui/section-header"

const education = [
  {
    institution: "Technische Universität Ilmenau",
    logo: "/tuIlmenau.png",
    degree: "M.Sc. Research in Computer and Systems Engineering",
    period: "Oct 2026 – Present",
    location: "Ilmenau, Germany",
  },
  {
    institution: "Parul University",
    logo: "/parul.webp",
    degree: "Bachelor of Technology in Information Technology",
    period: "Oct 2020 – May 2024",
    location: "Vadodara, Gujarat",
    gpa: "CGPA 7.93/10",
  },
]

export default function Education() {
  return (
    <section id="education" className="border-t py-16 sm:py-20">
      <SectionHeader title="Education" description="My academic background." align="left" />
      <div className="divide-y divide-border border-y border-border">
        {education.map((item) => (
          <article key={item.institution} className="grid gap-5 py-7 sm:grid-cols-[112px_1fr_auto] sm:items-center">
            <div className="flex h-16 w-28 items-center justify-center rounded-lg border border-slate-200 bg-white p-2.5">
              <Image src={item.logo} alt={item.institution + " logo"} width={92} height={44}
                className="h-full w-full object-contain" />
            </div>
            <div>
              <h3 className="text-xl font-semibold tracking-tight">{item.institution}</h3>
              <p className="mt-1 text-muted-foreground">{item.degree}</p>
              <p className="mt-2 text-sm text-muted-foreground">{item.location}{item.gpa && " · " + item.gpa}</p>
            </div>
            <p className="text-sm text-muted-foreground sm:self-start sm:pt-1">{item.period}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
