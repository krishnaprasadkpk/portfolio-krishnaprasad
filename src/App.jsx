import { MotionConfig, motion, useReducedMotion, useSpring } from 'framer-motion'
import portrait from './assets/profile.jpg'
import './App.css'

const github = 'https://github.com/krishnaprasadkpk'
const email = 'mailto:krishnaprasadk815@gmail.com'
const projects = [
  {
    name: 'Bill Splitter',
    cover: '/bill-splitter.webp',
    description: 'Scan a receipt, split items among friends and settle up with individual UPI QR codes.',
    detail: 'I calculate every split in paise so the shares add up exactly, even after taxes, tips and discounts. Gemini reads receipts, with Tesseract as an offline fallback.',
    stack: 'React · TypeScript · FastAPI · PostgreSQL',
    url: 'https://bill-splitter-zeta-plum.vercel.app',
    source: `${github}/bill-splitter`,
  },
  {
    name: 'Ask-AI',
    cover: '/ask-ai.webp',
    description: 'Upload a screenplay or short story to turn the cast into illustrated character profiles.',
    detail: 'I built a FastAPI service that uses Gemini to identify each character’s role, traits and appearance. It passes those details to DALL·E to generate a matching portrait. The React app uses JWT for sign-in.',
    stack: 'React · FastAPI · MongoDB · Gemini · DALL·E',
    url: `${github}/Ask-ai`,
  },
  {
    name: 'Chat App',
    cover: '/chat.svg',
    description: 'Create rooms, join conversations and exchange messages in real time.',
    detail: 'WebSockets deliver live messages. I built REST APIs for accounts, rooms and message history, with JWT authentication and MongoDB for storage.',
    stack: 'React · FastAPI · WebSockets · MongoDB',
    url: `${github}/Chat`,
  },
  {
    name: 'MediAI',
    cover: '/mediai.svg',
    description: 'A machine learning project exploring pneumonia detection in chest X-rays.',
    detail: 'I trained a convolutional neural network to classify chest X-rays, including distinguishing between bacterial and viral pneumonia in the dataset.',
    stack: 'Python · CNN · HTML · CSS',
    url: `${github}/MediAI`,
  },
]

const skills = [
  ['Languages', 'Python, TypeScript, JavaScript, C/C++, PowerShell'],
  ['Backend', 'FastAPI, Node.js, Express.js, REST APIs, JWT, WebSockets'],
  ['Frontend', 'React, Next.js, HTML5, CSS3'],
  ['Databases', 'MongoDB, MySQL, PostgreSQL'],
  ['Cloud & DevOps', 'Azure, Azure AI Agent Foundry, Docker, Git, CI/CD pipelines'],
  ['AI Tools', 'GitHub Copilot, Claude Code, Google Antigravity'],
]

function usePointerShift(distance) {
  const reduced = useReducedMotion()
  const x = useSpring(0, { stiffness: 145, damping: 21 })
  const y = useSpring(0, { stiffness: 145, damping: 21 })
  function onPointerMove(event) {
    if (reduced || event.pointerType !== 'mouse') return
    const rect = event.currentTarget.getBoundingClientRect()
    x.set(((event.clientX - rect.left) / rect.width - 0.5) * distance)
    y.set(((event.clientY - rect.top) / rect.height - 0.5) * distance)
  }
  function onPointerLeave() {
    x.set(0)
    y.set(0)
  }
  return { style: { x, y }, events: { onPointerMove, onPointerLeave } }
}

function Magnet({ children, ...props }) {
  const shift = usePointerShift(10)
  return <motion.a {...props} {...shift.events} style={shift.style}>{children}</motion.a>
}

const reveal = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
}

function Hero() {
  const shift = usePointerShift(18)
  return (
    <section className="hero" {...shift.events}>
      <div className="portrait">
        <motion.img src={portrait} alt="Krishnaprasad K" style={shift.style}
          initial={{ scale: 1.15 }} animate={{ scale: 1.06 }} transition={{ duration: 1.2 }} />
      </div>
      <motion.div className="intro" initial="hidden" animate="visible"
        variants={{ visible: { transition: { staggerChildren: 0.09 } } }}>
        <motion.p variants={reveal} className="location">Bengaluru, India</motion.p>
        <motion.h1 variants={reveal}>Krishnaprasad K</motion.h1>
        <motion.p variants={reveal} className="role">Full-stack software engineer</motion.p>
        <motion.p variants={reveal}>I build cloud applications and AI tools.</motion.p>
        <motion.div variants={reveal} className="actions">
          <Magnet className="primary" href="#work">Explore projects ↓</Magnet>
          <Magnet href="#contact">Get in touch ↗</Magnet>
        </motion.div>
      </motion.div>
    </section>
  )
}

function Project({ project }) {
  const shift = usePointerShift(-20)
  return (
    <motion.article variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}>
      <a className="project-link" href={project.url} {...shift.events}>
        <div className="cover">
          <motion.img src={project.cover} alt="" style={shift.style} />
        </div>
        <h3>{project.name} ↗</h3>
      </a>
      <p>{project.description}</p>
      <details>
        <summary>Technical details</summary>
        <p>{project.detail}</p>
        <p className="stack">{project.stack}</p>
      </details>
      <div className="project-links">
        {project.source && <a href={project.url}>Live demo ↗</a>}
        <a href={project.source ?? project.url}>Source code ↗</a>
      </div>
    </motion.article>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <header>
        <a href="#top" aria-label="Krishnaprasad K, home"><img width="38" src="/favicon.svg" alt="" /></a>
        <nav>
          <a href="#work">Work</a>
          <a href="#experience">Experience</a>
          <a href="#skills">Skills</a>
          <a href="#about">About</a>
        </nav>
        <Magnet className="resume" href="/Krishnaprasad_K_Resume.pdf" target="_blank" rel="noopener">Resume ↗</Magnet>
      </header>
      <main>
        <Hero />
        <section id="work">
          <h2>Projects <small>({String(projects.length).padStart(2, '0')})</small></h2>
          <div className="projects">
            {projects.map(project => <Project key={project.name} project={project} />)}
          </div>
        </section>
        <section id="experience">
          <h2>Experience</h2>
          <div className="job">
            <motion.span className="line" initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }}
              viewport={{ once: true }} transition={{ duration: 0.8 }} />
            <h3>Terawe</h3>
            <p>Aug 2024 — Present</p>
            <p>Associate Software Engineer</p>
            <div className="contributions">
              <div>
                <h4>CI/CD failure analysis</h4>
                <p>I built a dashboard with Next.js, FastAPI and MySQL that helps developers find out why a pipeline failed. I integrated Azure AI Agent Foundry to analyze logs and surface likely root causes, reducing the time developers spent tracing errors manually.</p>
              </div>
              <div>
                <h4>SkillUp learning platform</h4>
                <p>I designed a hierarchical permissions model and built Node.js and Express APIs to control access across user roles. I also built upload endpoints for video, audio, documents and images.</p>
              </div>
              <div>
                <h4>Payments and reporting</h4>
                <p>I integrated Stripe for course enrollments and badge purchases, including secure webhook handling. I built reporting APIs for revenue, enrollments and course performance, along with email notifications and audit logs.</p>
              </div>
              <div>
                <h4>Employee management</h4>
                <p>I built a React and FastAPI portal for HR teams to manage employee records and automated the workflow for reviewing and approving leave requests.</p>
              </div>
            </div>
          </div>
        </section>
        <section className="profile-section" id="about">
          <h2>About</h2>
          <div>
            <p>I’m a full-stack engineer based in Bengaluru. Since joining Terawe in 2024, I’ve worked on cloud applications for developers, educators and HR teams. I build the interfaces people use and the services that handle their data, permissions and payments.</p>
            <p>Outside work, I’ve been exploring how AI can turn unstructured input into something useful, whether that’s a photo of a dinner bill or a character description buried in a screenplay.</p>
          </div>
        </section>
        <section className="profile-section" id="skills">
          <h2>Technical skills</h2>
          <dl>
            {skills.map(([category, tools]) => (
              <div key={category}><dt>{category}</dt><dd>{tools}</dd></div>
            ))}
          </dl>
        </section>
        <section className="profile-section" id="certifications">
          <h2>Certifications</h2>
          <dl>
            <div>
              <dt>GitHub Copilot</dt>
              <dd>GitHub · Earned 16 Sep 2025 · <a href="https://learn.microsoft.com/api/credentials/share/en-in/KrishnaprasadK-6890/9831E737CDE9FCDD?sharingId=559C89CF8B6A9DC">View certificate ↗</a></dd>
            </div>
            <div>
              <dt>Microsoft Certified: Azure Cosmos DB AI Developer Associate</dt>
              <dd>Microsoft · Earned 4 Sep 2024 · <a href="https://learn.microsoft.com/api/credentials/share/en-in/KrishnaprasadK-6890/53E21415FE6E201B?sharingId=559C89CF8B6A9DC">View certificate ↗</a></dd>
            </div>
            <div>
              <dt>Programming, Data Structures and Algorithms Using Python</dt>
              <dd>NPTEL · Jul–Sep 2023 · <a href="https://archive.nptel.ac.in/content/noc/NOC23/SEM2/Ecertificates/106/noc23-cs95/Course/NPTEL23CS95S4479019610068731.pdf">View certificate (PDF) ↗</a></dd>
            </div>
          </dl>
        </section>
        <section className="profile-section">
          <h2>Education</h2>
          <div>
            <h3>Model Engineering College</h3>
            <p>B.Tech in Computer Science and Engineering</p>
            <p>Thrikkakara, Kerala · 2020 — 2024 · CGPA 8.3</p>
          </div>
        </section>
      </main>
      <footer id="contact">
        <a href={email}>Get in touch ↗</a>
        <div>
          <a href={email}>Email</a>
          <a href="https://www.linkedin.com/in/krishnaprasad-kpk/">LinkedIn</a>
          <a href={github}>GitHub</a>
          <a href="tel:+917510784658">+91 75107 84658</a>
        </div>
      </footer>
    </MotionConfig>
  )
}
