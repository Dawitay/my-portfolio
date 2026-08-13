import React, { useState, useEffect } from 'react'
import {
  Github,
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  Brain,
  Code2,
  GraduationCap,
  Menu,
  X,
  Terminal,
  Briefcase,
  Cpu,
  Layers,
  Database,
  Sparkles,
  ArrowUpRight,
  Send,
  ClipboardCheck,
  Radio,
  Wrench,
  Award,
} from 'lucide-react'

const PROFILE = {
  name: 'Dawit Ayele',
  title: 'Software Engineer & AI Researcher',
  location: 'Addis Ababa, Ethiopia',
  email: 'wsenbetdawit@gmail.com',
  phone: '+251936140610',
  github: 'https://github.com/Dawitay',
  linkedin: 'https://www.linkedin.com/in/dawit-ayele-woldesenbet-67140a186',
}

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

const SKILLS = [
  {
    category: 'AI & Machine Learning',
    icon: Brain,
    items: ['TensorFlow', 'PyTorch', 'Keras', 'Computer Vision (CNNs)', 'NLP', 'LSTM / Time-Series', 'Deep Learning', 'Data Analysis'],
  },
  {
    category: 'Languages',
    icon: Code2,
    items: ['Python', 'Java', 'JavaScript (ES6+)', 'Node.js', 'HTML5 / CSS3'],
  },
  {
    category: 'Web Development',
    icon: Layers,
    items: ['Next.js (App Router)', 'React.js', 'Tailwind CSS', 'WordPress CMS', 'REST APIs'],
  },
  {
    category: 'Tools & Deployment',
    icon: Database,
    items: ['Git', 'GitHub', 'cPanel', 'Vercel', 'Local Hosting'],
  },
]

const PROJECTS = [
  {
    title: 'Bati Bank Credit Scoring Model',
    category: 'ai',
    role: 'AI / Data Science Developer',
    tags: ['Python', 'Jupyter', 'WoE Binning', 'RFMS'],
    description:
      'Credit scoring model using the RFMS formalism (Recency, Frequency, Monetary, Subscription Status) to classify eCommerce customers as high- or low-risk for a Buy-Now-Pay-Later service. Applied Weight of Evidence binning and risk probability estimation, and built the pipeline from raw transactions to a final risk classification.',
  },
  {
    title: 'Mental Health Sentiment Analysis with Explainable AI',
    category: 'ai',
    role: 'AI Developer (Group Project)',
    tags: ['VADER', 'Scikit-learn', 'BiLSTM', 'LIME', 'SHAP'],
    description:
      'Sentiment analysis and model-explainability pipeline on mental health campaign tweets. Implemented and compared VADER, Logistic Regression, SVM, and BiLSTM classifiers, then applied LIME and SHAP to explain predictions and improve interpretability.',
  },
  {
    title: 'Brent Oil Price Change Point Detection',
    category: 'data',
    role: 'Data Analyst',
    tags: ['Python', 'ruptures (PELT)', 'PyMC', 'Bayesian'],
    description:
      'Analyzed structural shifts in Brent oil prices using frequentist and Bayesian change point detection. Applied the PELT algorithm to detect structural breaks in mean price, and built a Bayesian change point model in PyMC via MCMC sampling to estimate volatility regime shifts.',
  },
  {
    title: 'Solar Radiation Analysis Dashboard',
    category: 'data',
    role: 'Data Analyst',
    tags: ['Python', 'Streamlit', 'Pandas'],
    description:
      'Interactive Streamlit dashboard visualizing solar radiation insights across multiple regions using GHI, DNI, and DHI metrics, built to surface regional trends for decision-making.',
  },
  {
    title: 'Instagram Clone (IGDawitClone)',
    category: 'web',
    role: 'Web Developer',
    tags: ['Next.js 16', 'Tailwind CSS', 'JavaScript'],
    description:
      'Instagram-style social media interface clone replicating the core layout and UI interaction patterns of the platform, with a fully responsive front end.',
  },
  {
    title: 'Google Search Engine Clone (Google-Dawit)',
    category: 'web',
    role: 'Web Developer',
    tags: ['Next.js 16', 'JavaScript'],
    description:
      "Clone of Google's search engine interface replicating its core search layout, page routing, and interaction flow.",
  },
]

const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'ai', label: 'AI / ML' },
  { key: 'data', label: 'Data' },
  { key: 'web', label: 'Web Apps' },
]

const TIMELINE = [
  {
    status: 'Current',
    icon: Briefcase,
    title: 'Fullstack Developer',
    place: 'Majestic Technologies · Addis Ababa',
    detail: 'Building and shipping full-stack web applications end to end.',
  },
  {
    status: '2025 – Present',
    icon: GraduationCap,
    title: 'M.Sc. in Artificial Intelligence',
    place: 'Addis Ababa Science and Technology University (AASTU)',
    detail: 'Advanced coursework in Machine Learning, Neural Networks, NLP, and AI System Architecture.',
  },
  {
    status: '2023 – 2024',
    icon: ClipboardCheck,
    title: 'QA Tester, ERP Testing Project',
    place: 'NISIR IT Solutions PLC',
    detail:
      'Functional testing across Inventory, Sales, Production, HR, and Asset Management ERP modules; wrote and executed test cases and worked within an Agile team to triage and communicate defects.',
  },
  {
    status: 'Mar 2023 – Mar 2024',
    icon: Radio,
    title: 'Active and Passive Engineer',
    place: 'ACME Network Service PLC · Addis Ababa',
    detail: 'Site configuration, troubleshooting, and major alarm clearing for RAN/BTS systems; managed power cabinets and network documentation.',
  },
  {
    status: '2017 – 2022',
    icon: GraduationCap,
    title: 'B.Sc. in Electromechanical Engineering',
    place: 'Addis Ababa Science and Technology University (AASTU)',
    detail: 'Focus areas: Control Systems, Robotics, and Automation.',
  },
  {
    status: 'Jun – Sep 2021',
    icon: Wrench,
    title: 'Junior Electromechanical Engineer (Intern)',
    place: 'Ethio-Engineering Group (EEPEMI) · Addis Ababa',
    detail: 'Designed motor control circuits and mechanical systems; used SolidWorks and PLC to automate manufacturing processes.',
  },
]

const CERTIFICATIONS = [
  { name: 'AI and Python Programming Training', org: 'Addis Ababa University', year: '2024' },
  { name: 'Kifiya AI Mastery Program', org: '10 Academy', year: '2025' },
  { name: 'Artificial Intelligence Training', org: 'Kenya ICT Authority', year: '2026' },
  { name: 'Applied Data Science Lab', org: 'WorldQuant University', year: '2026' },
  { name: 'Getting Started with Deep Learning', org: 'NVIDIA', year: '2024' },
  { name: 'Software Development', org: 'PLP Academy', year: '2025' },
  { name: 'Cybersecurity Essentials & Network Defense', org: 'Cisco NetAcad', year: '2023' },
  { name: 'Programming Fundamentals', org: 'Udacity', year: '2024' },
]

function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0])
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-40% 0px -50% 0px' }
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [ids])
  return active
}

function Badge({ children }) {
  return (
    <span className="inline-flex items-center rounded-full border border-line bg-surface2/60 px-3 py-1 text-xs font-mono text-slate-300">
      {children}
    </span>
  )
}

function SectionEyebrow({ index, children }) {
  return (
    <div className="mb-3 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-teal">
      <span className="text-cyan">{index}</span>
      <span className="h-px w-8 bg-line" />
      <span>{children}</span>
    </div>
  )
}

function Nav() {
  const [open, setOpen] = useState(false)
  const active = useActiveSection(['about', 'skills', 'projects', 'experience', 'contact'])

  return (
    <header className="fixed top-0 z-50 w-full border-b border-line/60 bg-base/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="font-mono text-lg font-semibold text-slate-100">
          Dawit<span className="text-cyan">.</span>dev
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors ${
                active === link.href.slice(1) ? 'text-cyan' : 'text-slate-400 hover:text-slate-100'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <a
            href="#contact"
            className="rounded-lg bg-cyan px-4 py-2 text-sm font-semibold text-slate-950 transition-transform hover:scale-[1.03] hover:bg-teal"
          >
            Hire Me
          </a>
        </div>

        <button
          className="text-slate-200 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-line/60 bg-base/95 px-6 pb-6 md:hidden">
          <nav className="flex flex-col gap-4 pt-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-sm font-medium text-slate-300 hover:text-cyan"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-lg bg-cyan px-4 py-2 text-center text-sm font-semibold text-slate-950"
            >
              Hire Me
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-20 md:pt-44 md:pb-32">
      <div className="absolute inset-0 bg-grid-glow" />
      <div className="relative mx-auto grid max-w-6xl gap-12 px-6 md:grid-cols-[1.1fr_0.9fr] md:items-center">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-surface2/60 px-4 py-1.5 font-mono text-xs text-teal">
            <Terminal size={14} />
            MSc AI Student @ AASTU · Full-Stack Developer
          </div>

          <h1 className="text-glow text-4xl font-extrabold leading-[1.1] text-slate-50 sm:text-5xl lg:text-6xl">
            Building Intelligent Systems &amp;{' '}
            <span className="bg-gradient-to-r from-cyan to-teal bg-clip-text text-transparent">
              High-Performance
            </span>{' '}
            Web Applications
          </h1>

          <p className="mt-6 max-w-xl text-lg text-slate-400">
            I'm {PROFILE.name}, a {PROFILE.title.toLowerCase()} based in {PROFILE.location}. I work
            at the intersection of electromechanical engineering, applied AI research, and
            full-stack web development — turning research into production-ready software.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-cyan px-5 py-3 text-sm font-semibold text-slate-950 transition-transform hover:scale-[1.03] hover:bg-teal"
            >
              View Projects
              <ArrowUpRight size={16} />
            </a>
            <a
              href="/Dawit-Ayele-Resume.pdf"
              className="inline-flex items-center gap-2 rounded-lg border border-line px-5 py-3 text-sm font-semibold text-slate-200 transition-colors hover:border-cyan hover:text-cyan"
            >
              Download Resume
            </a>
          </div>

          <div className="mt-8 flex items-center gap-5">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="text-slate-400 transition-colors hover:text-cyan"
              aria-label="GitHub"
            >
              <Github size={20} />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="text-slate-400 transition-colors hover:text-cyan"
              aria-label="Email"
            >
              <Mail size={20} />
            </a>
            <a
              href={`tel:${PROFILE.phone}`}
              className="text-slate-400 transition-colors hover:text-cyan"
              aria-label="Phone"
            >
              <Phone size={20} />
            </a>
          </div>
        </div>

        <div className="relative">
          <div className="rounded-xl border border-line bg-surface shadow-2xl shadow-cyan/5">
            <div className="flex items-center gap-2 border-b border-line px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-red-400/70" />
              <span className="h-3 w-3 rounded-full bg-yellow-400/70" />
              <span className="h-3 w-3 rounded-full bg-green-400/70" />
              <span className="ml-3 font-mono text-xs text-slate-500">profile.json</span>
            </div>
            <pre className="overflow-x-auto p-6 font-mono text-sm leading-relaxed text-slate-300">
              <code>
                <span className="text-slate-500">{'{'}</span>{'\n'}
                {'  '}<span className="text-cyan">"name"</span>:{' '}
                <span className="text-teal">"Dawit Ayele"</span>,{'\n'}
                {'  '}<span className="text-cyan">"role"</span>:{' '}
                <span className="text-teal">"Software Engineer, AI Researcher"</span>,{'\n'}
                {'  '}<span className="text-cyan">"focus"</span>: [{'\n'}
                {'    '}<span className="text-teal">"Full-Stack Web Dev"</span>,{'\n'}
                {'    '}<span className="text-teal">"Deep Learning"</span>,{'\n'}
                {'    '}<span className="text-teal">"AI Research"</span>{'\n'}
                {'  '}],{'\n'}
                {'  '}<span className="text-cyan">"location"</span>:{' '}
                <span className="text-teal">"Addis Ababa, ET"</span>,{'\n'}
                {'  '}<span className="text-cyan">"available"</span>:{' '}
                <span className="text-orange-300">true</span>
                <span className="cursor-blink text-teal">_</span>{'\n'}
                <span className="text-slate-500">{'}'}</span>
              </code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-24">
      <SectionEyebrow index="01">About</SectionEyebrow>
      <div className="grid gap-10 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
        <h2 className="text-3xl font-bold text-slate-50 sm:text-4xl">
          Where engineering, AI research, and web craft meet.
        </h2>
        <div className="space-y-5 text-slate-400">
          <p>
            My path started in <span className="text-slate-200">Electromechanical Engineering</span>,
            which is where I learned to think in systems — inputs, feedback, failure modes. That
            foundation now shows up in how I approach AI research and software: I care about how
            things behave under real conditions, not just in a notebook.
          </p>
          <p>
            Today I split my time between full-stack development — building and shipping products
            as a{' '}
            <span className="text-slate-200">Fullstack Developer at Majestic Technologies</span> —
            and graduate research toward my{' '}
            <span className="text-slate-200">MSc in Artificial Intelligence at AASTU</span>, where I
            work on computer vision, time-series modeling, and applied deep learning.
          </p>
          <p>
            I'm most interested in the space where a model stops being a research artifact and
            becomes a dependable part of a real product.
          </p>
        </div>
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section id="skills" className="border-y border-line/60 bg-surface/40">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <SectionEyebrow index="02">Skills Matrix</SectionEyebrow>
        <h2 className="mb-10 text-3xl font-bold text-slate-50 sm:text-4xl">What I build with.</h2>

        <div className="grid gap-6 sm:grid-cols-2">
          {SKILLS.map(({ category, icon: Icon, items }) => (
            <div
              key={category}
              className="card-hover rounded-xl border border-line bg-surface p-6"
            >
              <div className="mb-4 flex items-center gap-3">
                <div className="rounded-lg border border-line bg-surface2 p-2 text-cyan">
                  <Icon size={20} />
                </div>
                <h3 className="font-semibold text-slate-100">{category}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {items.map((item) => (
                  <Badge key={item}>{item}</Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Projects() {
  const [filter, setFilter] = useState('all')
  const filtered = filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter)

  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-24">
      <SectionEyebrow index="03">Projects</SectionEyebrow>
      <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
        <h2 className="text-3xl font-bold text-slate-50 sm:text-4xl">Featured work.</h2>
        <div className="flex gap-2 rounded-lg border border-line bg-surface p-1">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`rounded-md px-4 py-1.5 text-sm font-medium transition-colors ${
                filter === f.key
                  ? 'bg-cyan text-slate-950'
                  : 'text-slate-400 hover:text-slate-100'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {filtered.map((project) => (
          <div
            key={project.title}
            className="card-hover flex flex-col rounded-xl border border-line bg-surface p-6"
          >
            <div className="mb-1 flex items-start justify-between gap-4">
              <h3 className="text-lg font-semibold text-slate-100">{project.title}</h3>
              <ExternalLink size={18} className="mt-1 shrink-0 text-slate-500" />
            </div>
            <p className="mb-3 font-mono text-xs uppercase tracking-wide text-teal">{project.role}</p>
            <p className="mb-5 text-sm leading-relaxed text-slate-400">{project.description}</p>
            <div className="mt-auto flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <Badge key={tag}>{tag}</Badge>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function Experience() {
  return (
    <section id="experience" className="border-y border-line/60 bg-surface/40">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <SectionEyebrow index="04">Experience &amp; Education</SectionEyebrow>
        <h2 className="mb-12 text-3xl font-bold text-slate-50 sm:text-4xl">The timeline.</h2>

        <div className="relative space-y-8 border-l border-line pl-8">
          {TIMELINE.map(({ status, icon: Icon, title, place, detail }) => (
            <div key={title} className="relative">
              <span className="absolute -left-[41px] flex h-8 w-8 items-center justify-center rounded-full border border-line bg-surface text-cyan">
                <Icon size={16} />
              </span>
              <div className="flex flex-wrap items-center gap-3">
                <h3 className="font-semibold text-slate-100">{title}</h3>
                <span className="rounded-full border border-teal/30 bg-teal/10 px-2.5 py-0.5 font-mono text-[11px] text-teal">
                  {status}
                </span>
              </div>
              <p className="mt-1 text-sm text-slate-400">{place}</p>
              <p className="mt-1 text-sm text-slate-500">{detail}</p>
            </div>
          ))}
        </div>

        <div className="mt-16">
          <h3 className="mb-6 flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-slate-300">
            <Award size={16} className="text-teal" />
            Certifications
          </h3>
          <div className="grid gap-3 sm:grid-cols-2">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.name}
                className="flex items-start justify-between gap-3 rounded-lg border border-line bg-surface px-4 py-3"
              >
                <div>
                  <p className="text-sm font-medium text-slate-200">{cert.name}</p>
                  <p className="text-xs text-slate-500">{cert.org}</p>
                </div>
                <span className="shrink-0 font-mono text-xs text-slate-500">{cert.year}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-24">
      <SectionEyebrow index="05">Contact</SectionEyebrow>
      <div className="grid gap-12 md:grid-cols-2">
        <div>
          <h2 className="mb-4 text-3xl font-bold text-slate-50 sm:text-4xl">Let's build something.</h2>
          <p className="mb-8 max-w-md text-slate-400">
            Open to full-stack and applied-AI opportunities and collaborations. The fastest way to
            reach me is email or phone.
          </p>

          <div className="space-y-4">
            <a
              href={`mailto:${PROFILE.email}`}
              className="flex items-center gap-3 text-slate-300 transition-colors hover:text-cyan"
            >
              <Mail size={18} className="text-teal" />
              {PROFILE.email}
            </a>
            <a
              href={`tel:${PROFILE.phone}`}
              className="flex items-center gap-3 text-slate-300 transition-colors hover:text-cyan"
            >
              <Phone size={18} className="text-teal" />
              {PROFILE.phone}
            </a>
            <div className="flex items-center gap-3 text-slate-300">
              <MapPin size={18} className="text-teal" />
              {PROFILE.location}
            </div>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 text-slate-300 transition-colors hover:text-cyan"
            >
              <Github size={18} className="text-teal" />
              github.com/Dawitay
            </a>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="rounded-xl border border-line bg-surface p-6">
          {sent ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <Sparkles className="mb-3 text-teal" size={28} />
              <p className="font-semibold text-slate-100">Message ready to send.</p>
              <p className="mt-1 text-sm text-slate-400">
                Wire this form up to EmailJS or an API route to deliver it — layout and state are
                already built.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-slate-500">
                  Name
                </label>
                <input
                  required
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-line bg-surface2 px-4 py-2.5 text-sm text-slate-100 outline-none transition-colors focus:border-cyan"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-slate-500">
                  Email
                </label>
                <input
                  required
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-line bg-surface2 px-4 py-2.5 text-sm text-slate-100 outline-none transition-colors focus:border-cyan"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-slate-500">
                  Message
                </label>
                <textarea
                  required
                  rows={4}
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  className="w-full resize-none rounded-lg border border-line bg-surface2 px-4 py-2.5 text-sm text-slate-100 outline-none transition-colors focus:border-cyan"
                  placeholder="What are you building?"
                />
              </div>
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-cyan px-4 py-3 text-sm font-semibold text-slate-950 transition-transform hover:scale-[1.01] hover:bg-teal"
              >
                Send Message
                <Send size={16} />
              </button>
            </div>
          )}
        </form>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="border-t border-line/60 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-sm text-slate-500 sm:flex-row">
        <p>© 2026 {PROFILE.name}. All rights reserved.</p>
        <div className="flex items-center gap-5">
          <a href={PROFILE.github} target="_blank" rel="noreferrer" className="hover:text-cyan">
            <Github size={18} />
          </a>
          <a href={`mailto:${PROFILE.email}`} className="hover:text-cyan">
            <Mail size={18} />
          </a>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <div className="min-h-screen bg-base font-sans text-slate-200 antialiased">
      <Nav />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
