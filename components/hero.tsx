import Link from "next/link"
import { ArrowDown, ArrowUpRight, Download, Github, Linkedin } from "lucide-react"

export default function Hero() {
  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mb-7 flex items-center gap-2 text-sm font-medium text-muted-foreground">
        <span className="h-2 w-2 rounded-full bg-teal-500" aria-hidden="true" />
        Ilmenau, Germany
      </div>
      <h1 className="max-w-3xl text-5xl font-semibold leading-[1.08] tracking-[-0.055em] sm:text-7xl">
        Kirti Patel
      </h1>
      <p className="mt-4 text-xl font-medium text-muted-foreground sm:text-2xl">Software Developer</p>
      <p className="mt-6 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">
        I build web applications with React and Next.js, with a focus on clear interfaces
        and practical tools. I’m currently pursuing my master’s in computer and systems engineering.
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <Link href="#projects" className="inline-flex items-center gap-2 rounded-lg bg-foreground px-5 py-3 text-sm font-medium text-background hover:opacity-85">
          View projects <ArrowDown className="h-4 w-4" />
        </Link>
        <Link href="/KpResume.pdf" target="_blank" className="inline-flex items-center gap-2 rounded-lg border px-5 py-3 text-sm font-medium hover:bg-muted">
          Resume <Download className="h-4 w-4" />
        </Link>
      </div>
      <div className="mt-7 flex flex-wrap gap-5 text-sm text-muted-foreground">
        <a className="inline-flex items-center gap-1.5 hover:text-foreground" href="https://github.com/kirtipatel79" target="_blank" rel="noreferrer"><Github className="h-4 w-4" /> GitHub <ArrowUpRight className="h-3 w-3" /></a>
        <a className="inline-flex items-center gap-1.5 hover:text-foreground" href="https://www.linkedin.com/in/kirtipatel79/" target="_blank" rel="noreferrer"><Linkedin className="h-4 w-4" /> LinkedIn <ArrowUpRight className="h-3 w-3" /></a>
        <a className="hover:text-foreground" href="mailto:kirtipatel79@outlook.com">Email</a>
      </div>
    </section>
  )
}
