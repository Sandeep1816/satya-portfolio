import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"

function Hero() {
  return (
    <header className="mx-auto w-full max-w-6xl px-4 py-10 md:py-16">
      <div className="flex flex-col gap-6">
        <div>
          <p className="text-sm text-muted-foreground">Good afternoon</p>
          <h1 className="text-balance text-3xl font-semibold leading-tight md:text-5xl">
            {"I'm "}
            <span className="text-primary">R. Sathya</span>
            {", a Graphic Designer, VFX Artist, and 3D Animator."}
          </h1>
          <p className="mt-4 max-w-3xl text-pretty text-base leading-relaxed md:text-lg">
            I hold a diploma in Graphic Design and 3D Animation & Visual Effects. I craft brand visuals, exhibition
            graphics, motion pieces, and 3D work—aiming for thoughtful, high-quality outcomes across digital and
            physical mediums.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <a href="#contact" className="inline-flex">
            <Button className="bg-primary text-primary-foreground hover:opacity-90">Contact</Button>
          </a>
          <a href="#work" className="inline-flex">
            <Button variant="outline">Selected Work</Button>
          </a>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
          <span>Based in Bangalore</span>
          <span aria-hidden="true">•</span>
          <a className="underline underline-offset-4" href="tel:+918197505347">
            +91 81975 05347
          </a>
          <span aria-hidden="true">•</span>
          <a className="underline underline-offset-4" href="mailto:satyapixal@gmail.com">
            satyapixal@gmail.com
          </a>
        </div>
      </div>
    </header>
  )
}

type Project = {
  title: string
  subtitle?: string
  tags: string[]
  image: string
  alt: string
  link?: string
}

const projects: Project[] = [
  {
    title: "Maxpo Exhibitions",
    subtitle: "Exhibition banners & promotional design",
    tags: ["Design", "Branding", "Motion"],
    // IMPORTANT: Replace with your image. You can upload images and swap the path.
    image: "/maxpo-exhibition-banner-on-site-mockup.jpg",
    alt: "Exhibition banner presentation",
    link: "https://drive.google.com/drive/folders/12HoCPs9qBWIkm7gbbwpakFMuZUG5jw75",
  },
  {
    title: "Navrathan Jewellers",
    subtitle: "Photo editing & catalog visuals",
    tags: ["Retouching", "Photography", "Design"],
    image: "/jewellery-retouching-and-catalog-design.jpg",
    alt: "Jewelry product retouching",
    link: "https://photos.app.goo.gl/D6KMDHuaNdHKykrd8",
  },
  {
    title: "Creative Experiments",
    subtitle: "3D / VFX & motion graphics",
    tags: ["3D", "VFX", "Motion"],
    image: "/3d-animation-and-vfx-still.jpg",
    alt: "3D and VFX showcase",
    link: "https://photos.app.goo.gl/REksy5mCv2BLFZWM8",
  },
]

function ProjectCard(p: Project) {
  return (
    <Card className="group overflow-hidden">
      <a
        href={p.link}
        target="_blank"
        rel="noreferrer"
        className="block focus:outline-none focus:ring-2 focus:ring-ring"
      >
        <div className="aspect-[16/10] overflow-hidden bg-secondary">
          <img
            src={p.image || "/placeholder.svg"}
            alt={p.alt}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>
        <CardHeader className="space-y-2">
          <CardTitle className="text-xl">{p.title}</CardTitle>
          {p.subtitle ? <p className="text-sm text-muted-foreground">{p.subtitle}</p> : null}
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2">
          {p.tags.map((t) => (
            <Badge key={t} variant="secondary" className="rounded-md">
              {t}
            </Badge>
          ))}
        </CardContent>
      </a>
    </Card>
  )
}

function SelectedWork() {
  return (
    <section id="work" className="mx-auto w-full max-w-6xl px-4 py-8 md:py-12">
      <div className="mb-6 flex items-end justify-between">
        <div>
          <h2 className="text-2xl font-semibold md:text-3xl">Selected work</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Highlights spanning exhibitions, branding, photo editing, and motion.
          </p>
        </div>
        <div className="hidden md:block">
          <Link href="#contact" className="text-sm underline underline-offset-4">
            Available for projects
          </Link>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((p) => (
          <ProjectCard key={p.title} {...p} />
        ))}
      </div>
    </section>
  )
}

function Experience() {
  return (
    <section id="experience" className="mx-auto w-full max-w-6xl px-4 py-8 md:py-12">
      <h2 className="text-2xl font-semibold md:text-3xl">Experience</h2>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Maxpo Exhibitions</CardTitle>
            <p className="text-sm text-muted-foreground">Graphic Designer — Aug 2024–Present</p>
          </CardHeader>
          <CardContent className="text-sm leading-relaxed text-muted-foreground">
            <ul className="list-inside list-disc space-y-1">
              <li>Designed exhibition banners and promotional materials.</li>
              <li>Built consistent brand guidelines.</li>
              <li>Produced motion graphics for event displays.</li>
            </ul>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Navrathan Jewellers</CardTitle>
            <p className="text-sm text-muted-foreground">Graphic Designer & Photo Editor — May 2023–Aug 2024</p>
          </CardHeader>
          <CardContent className="text-sm leading-relaxed text-muted-foreground">
            <ul className="list-inside list-disc space-y-1">
              <li>Designed catalogs and social visuals.</li>
              <li>High-quality product retouching and color work.</li>
              <li>Delivered assets for online and print.</li>
            </ul>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Alackrity Consols Pvt Ltd</CardTitle>
            <p className="text-sm text-muted-foreground">Creative Designer — Feb 2022–Jan 2023</p>
          </CardHeader>
          <CardContent className="text-sm leading-relaxed text-muted-foreground">
            <ul className="list-inside list-disc space-y-1">
              <li>Marketing collateral: brochures, presentations, infographics.</li>
              <li>Email templates and ads with the marketing team.</li>
              <li>Packaging and branding collateral.</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}

function Skills() {
  const skills = [
    { label: "Photoshop" },
    { label: "Illustrator" },
    { label: "InDesign" },
    { label: "After Effects" },
    { label: "Premiere Pro" },
    { label: "CorelDRAW" },
    { label: "Autodesk Maya" },
    { label: "Unreal Engine" },
  ]
  return (
    <section id="skills" className="mx-auto w-full max-w-6xl px-4 py-8 md:py-12">
      <h2 className="text-2xl font-semibold md:text-3xl">Core competencies</h2>
      <div className="mt-4 flex flex-wrap gap-2">
        {skills.map((s) => (
          <Badge key={s.label} variant="outline" className="rounded-md">
            {s.label}
          </Badge>
        ))}
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="mx-auto w-full max-w-6xl px-4 py-10 md:py-16">
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <h2 className="text-2xl font-semibold md:text-3xl">Let&apos;s work together</h2>
          <p className="mt-3 max-w-prose text-muted-foreground">
            If you&apos;d like to discuss a project or say hi, I&apos;m always down to chat.
          </p>
          <div className="mt-5 flex gap-3">
            <a href="mailto:satyapixal@gmail.com">
              <Button className="bg-primary text-primary-foreground hover:opacity-90">Email me</Button>
            </a>
            <a href="tel:+918197505347">
              <Button variant="outline">Call</Button>
            </a>
          </div>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Contact details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Mail</span>
              <a className="underline underline-offset-4" href="mailto:satyapixal@gmail.com">
                satyapixal@gmail.com
              </a>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Phone</span>
              <a className="underline underline-offset-4" href="tel:+918197505347">
                +91 81975 05347
              </a>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Location</span>
              <span>Sahakar Nagar, Bangalore</span>
            </div>
          </CardContent>
        </Card>
      </div>
      <p className="mt-10 text-xs text-muted-foreground">© {new Date().getFullYear()}. Crafted by R. Sathya.</p>
    </section>
  )
}

export default function Page() {
  return (
    <main>
      <nav className="sticky top-0 z-10 w-full border-b bg-background/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div className="flex items-baseline gap-2">
            <span className="text-sm text-muted-foreground">Portfolio</span>
            <span className="font-medium">R. Sathya</span>
          </div>
          <div className="hidden gap-6 text-sm md:flex">
            <a href="#work" className="text-muted-foreground hover:text-foreground">
              Work
            </a>
            <a href="#experience" className="text-muted-foreground hover:text-foreground">
              Experience
            </a>
            <a href="#skills" className="text-muted-foreground hover:text-foreground">
              Skills
            </a>
            <a href="#contact" className="text-muted-foreground hover:text-foreground">
              Contact
            </a>
          </div>
        </div>
      </nav>
      <Hero />
      <SelectedWork />
      <Experience />
      <Skills />
      <Contact />
    </main>
  )
}
