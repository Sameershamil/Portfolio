import { useEffect, useMemo, useState } from 'react'
import './App.css'

const contactEmail = 'sameercoranamcode@gmail.com'

const heroRoles = [
  'Python Full Stack Developer',
  'Django and React Specialist',
  'API and UI Problem Solver',
]

const quickStats = [
  { value: '12', label: 'Core Skills' },
  { value: '4', label: 'Featured Projects' },
  { value: '1', label: 'Internship Role' },
]

const skills = [
  'Python',
  'Django',
  'React.js',
  'JavaScript',
  'HTML5',
  'CSS3',
  'Bootstrap',
  'MySQL',
  'REST APIs',
  'Git & GitHub',
  'Responsive Design',
  'Machine Learning',
]

const experienceHighlights = [
  'Built responsive web applications for practical business use cases.',
  'Developed frontend interfaces using HTML, CSS, Bootstrap, and JavaScript.',
  'Worked with MySQL databases for structured and reliable data handling.',
  'Created and integrated REST APIs across full-stack workflows.',
  'Collaborated with teams on end-to-end project delivery.',
]

const projects = [
  {
    title: 'Photography Contest Website',
    stack: ['HTML', 'CSS', 'Bootstrap', 'JavaScript'],
    description:
      'Responsive event-style website with an interactive interface, polished sections, and conversion-friendly visual hierarchy.',
  },
  {
    title: 'Personal Portfolio Website',
    stack: ['React', 'Responsive UI', 'Modern CSS'],
    description:
      'Professional portfolio experience that presents skills, projects, and contact information with premium recruiter-first storytelling.',
  },
  {
    title: 'Movie Review Website',
    stack: ['React.js', 'JavaScript', 'UI Components'],
    description:
      'Movie discovery and review interface built for smooth browsing, clear information layout, and engaging frontend interactions.',
  },
  {
    title: 'Electric Vehicle Price Prediction',
    stack: ['Python', 'Machine Learning', 'Data Analysis'],
    description:
      'Predictive machine learning project that estimates EV prices from vehicle specifications using Python-based modeling workflows.',
  },
]

const certifications = [
  'Python Full Stack Development',
  'Generative AI for Beginners - Simplilearn',
  'Gemini for Google Workspace - Google Cloud',
]

const socialLinks = [
  {
    label: 'GitHub Profile',
    href: 'https://github.com/Sameershamil',
    helper: '@Sameershamil',
  },
  {
    label: 'LinkedIn Profile',
    href: 'https://www.linkedin.com/in/sameer-s-a17890361',
    helper: 'sameer-s-a17890361',
  },
]

function IconArrow() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M7 17 17 7M9 7h8v8"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </svg>
  )
}

function IconGithub() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 2.5a9.5 9.5 0 0 0-3 18.52c.48.09.66-.21.66-.47v-1.65c-2.68.58-3.25-1.14-3.25-1.14a2.55 2.55 0 0 0-1.07-1.41c-.87-.6.07-.59.07-.59a2.02 2.02 0 0 1 1.47.99 2.07 2.07 0 0 0 2.83.8 2.07 2.07 0 0 1 .62-1.29c-2.14-.24-4.39-1.07-4.39-4.78a3.73 3.73 0 0 1 .99-2.59 3.46 3.46 0 0 1 .09-2.55s.81-.26 2.64.99a9.13 9.13 0 0 1 4.81 0c1.83-1.25 2.64-.99 2.64-.99.37.8.4 1.72.09 2.55a3.72 3.72 0 0 1 .99 2.59c0 3.72-2.25 4.53-4.4 4.77a2.32 2.32 0 0 1 .66 1.8v2.67c0 .26.17.57.67.47A9.5 9.5 0 0 0 12 2.5Z"
        fill="currentColor"
      />
    </svg>
  )
}

function IconLinkedIn() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M6.94 8.5H3.56V20h3.38V8.5Zm.22-3.56A1.96 1.96 0 1 0 5.2 6.9a1.96 1.96 0 0 0 1.96-1.96ZM20.44 13.02c0-3.32-1.77-4.87-4.14-4.87a3.57 3.57 0 0 0-3.21 1.77V8.5H9.7c.05.94 0 11.5 0 11.5h3.39v-6.42c0-.34.03-.68.12-.92a1.86 1.86 0 0 1 1.74-1.24c1.23 0 1.72.92 1.72 2.28V20h3.38v-6.98Z"
        fill="currentColor"
      />
    </svg>
  )
}

function IconMail() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M4 6.5h16v11H4z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        rx="2"
      />
      <path
        d="m5 8 7 5 7-5"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </svg>
  )
}

function IconPhone() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M8.2 3.5h2.1a1 1 0 0 1 1 .87l.3 2.2a1 1 0 0 1-.29.86L9.84 8.9a14.67 14.67 0 0 0 5.26 5.26l1.47-1.47a1 1 0 0 1 .86-.29l2.2.3a1 1 0 0 1 .87 1v2.1a1 1 0 0 1-.9 1A15.1 15.1 0 0 1 4.4 4.4a1 1 0 0 1 1-.9Z"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </svg>
  )
}

function IconLocation() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 21s6-5.33 6-11a6 6 0 1 0-12 0c0 5.67 6 11 6 11Z"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
      <circle cx="12" cy="10" r="2.25" fill="currentColor" />
    </svg>
  )
}

function App() {
  const [typedRole, setTypedRole] = useState('')
  const [roleIndex, setRoleIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitMessage, setSubmitMessage] = useState({ type: '', text: '' })
  const [formStartedAt, setFormStartedAt] = useState(() => Date.now())
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  const particles = useMemo(
    () =>
      Array.from({ length: 18 }, (_, index) => ({
        id: index,
        size: `${(index % 4) + 2}px`,
        left: `${(index * 13 + 7) % 100}%`,
        delay: `${index * 0.55}s`,
        duration: `${12 + (index % 5) * 2}s`,
      })),
    [],
  )

  useEffect(() => {
    const activeRole = heroRoles[roleIndex]
    const isComplete = typedRole === activeRole
    const isCleared = typedRole.length === 0
    const delay = isComplete ? 1400 : isDeleting ? 45 : 85

    const timeout = window.setTimeout(() => {
      if (!isDeleting) {
        if (typedRole.length < activeRole.length) {
          setTypedRole(activeRole.slice(0, typedRole.length + 1))
        } else {
          setIsDeleting(true)
        }
      } else if (!isCleared) {
        setTypedRole(activeRole.slice(0, typedRole.length - 1))
      } else {
        setIsDeleting(false)
        setRoleIndex((currentIndex) => (currentIndex + 1) % heroRoles.length)
      }
    }, delay)

    return () => window.clearTimeout(timeout)
  }, [isDeleting, roleIndex, typedRole])

  useEffect(() => {
    const updateProgress = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0
      setScrollProgress(progress)
    }

    updateProgress()
    window.addEventListener('scroll', updateProgress, { passive: true })

    return () => window.removeEventListener('scroll', updateProgress)
  }, [])

  useEffect(() => {
    const revealedElements = document.querySelectorAll('[data-reveal]')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
          }
        })
      },
      { threshold: 0.16 },
    )

    revealedElements.forEach((element) => observer.observe(element))

    return () => observer.disconnect()
  }, [])

  const handleInputChange = (event) => {
    const { name, value } = event.target

    if (submitMessage.text) {
      setSubmitMessage({ type: '', text: '' })
    }

    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    const formElement = event.currentTarget
    const submittedFormData = new FormData(formElement)
    const trimmedData = Object.fromEntries(
      Object.entries(formData).map(([key, value]) => [key, value.trim()]),
    )
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (submittedFormData.get('website')) {
      setSubmitMessage({
        type: 'success',
        text: 'Thank you for contacting me. I will get back to you soon.',
      })
      return
    }

    if (Date.now() - formStartedAt < 2500) {
      setSubmitMessage({
        type: 'error',
        text: 'Please take a moment to complete the form before submitting.',
      })
      return
    }

    if (!emailPattern.test(trimmedData.email)) {
      setSubmitMessage({
        type: 'error',
        text: 'Please enter a valid email address.',
      })
      return
    }

    setIsSubmitting(true)

    const payload = new FormData()
    payload.append('name', trimmedData.name)
    payload.append('email', trimmedData.email)
    payload.append('subject', trimmedData.subject)
    payload.append(
      'message',
      [
        'New portfolio contact form submission',
        '',
        `Name: ${trimmedData.name}`,
        `Email: ${trimmedData.email}`,
        `Subject: ${trimmedData.subject}`,
        '',
        'Message:',
        trimmedData.message,
      ].join('\n'),
    )
    payload.append('_subject', `Portfolio Contact: ${trimmedData.subject}`)
    payload.append('_template', 'table')
    payload.append('_honey', '')

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${contactEmail}`, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
        },
        body: payload,
      })

      if (!response.ok) {
        throw new Error('Submission failed')
      }

      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
      })
      formElement.reset()
      setSubmitMessage({
        type: 'success',
        text: 'Thank you for contacting me. I will get back to you soon.',
      })
      setFormStartedAt(Date.now())
    } catch {
      setSubmitMessage({
        type: 'error',
        text: `Sorry, your message could not be sent right now. Please email me directly at ${contactEmail}.`,
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="app-shell">
      <div className="scroll-progress" style={{ width: `${scrollProgress}%` }} />

      <div className="background-effects" aria-hidden="true">
        <div className="aurora aurora-one" />
        <div className="aurora aurora-two" />
        <div className="grid-overlay" />
        <div className="particles">
          {particles.map((particle) => (
            <span
              key={particle.id}
              className="particle"
              style={{
                '--particle-size': particle.size,
                '--particle-left': particle.left,
                '--particle-delay': particle.delay,
                '--particle-duration': particle.duration,
              }}
            />
          ))}
        </div>
      </div>

      <header className="site-header">
        <a className="brand-mark" href="#home" aria-label="Go to home">
          <span>SS</span>
        </a>
        <nav className="site-nav" aria-label="Primary navigation">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section className="hero-section section" id="home">
          <div className="hero-copy" data-reveal>
            <span className="eyebrow">Open to software developer opportunities</span>
            <h1>Sameer</h1>
            <div className="typing-shell" aria-live="polite">
              <span className="typing-text">{typedRole}</span>
              <span className="typing-cursor" />
            </div>
            <p className="hero-intro">
              Passionate Python Full Stack Developer with expertise in Django, React.js,
              JavaScript, MySQL, and modern web technologies. I build scalable,
              responsive, and user-friendly web applications that solve real-world
              problems.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="/Sameer-Showkkath-Resume.txt" download>
                Download Resume
              </a>
              <a className="button button-secondary" href="#contact">
                Contact Me
              </a>
              <a className="button button-ghost" href="#projects">
                View Projects
              </a>
            </div>
          </div>

          <div className="hero-panel glass-card" data-reveal>
            <div className="hero-card-top">
              <span className="availability-dot" />
              <p>Building full-stack products with clean UX and practical business value.</p>
            </div>
            <div className="hero-metrics">
              {quickStats.map((stat) => (
                <article key={stat.label} className="metric-card">
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </article>
              ))}
            </div>
            <div className="spotlight-card">
              <p className="spotlight-label">Current Focus</p>
              <h2>Modern web applications powered by Python, APIs, and responsive UI.</h2>
              <div className="spotlight-tags">
                <span>Django</span>
                <span>React.js</span>
                <span>MySQL</span>
                <span>REST APIs</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="about">
          <div className="section-heading" data-reveal>
            <span className="section-kicker">About Me</span>
            <h2>Professional, recruiter-friendly, and built to communicate impact fast.</h2>
          </div>
          <div className="two-column-grid">
            <article className="glass-card narrative-card" data-reveal>
              <p>
                I am a results-driven Python Full Stack Developer with hands-on
                experience in web development, REST APIs, database management, and
                responsive UI design. I enjoy transforming ideas into powerful digital
                experiences and continuously learning new technologies.
              </p>
            </article>
            <article className="glass-card narrative-card" data-reveal>
              <p>
                I bring a balanced full-stack mindset, combining backend logic, clean
                database design, and polished frontend execution to deliver solutions
                that are reliable, scalable, and easy to use.
              </p>
            </article>
          </div>
        </section>

        <section className="section" id="skills">
          <div className="section-heading" data-reveal>
            <span className="section-kicker">Skills</span>
            <h2>Core technologies shaped for product-ready full-stack delivery.</h2>
          </div>
          <div className="skills-grid">
            {skills.map((skill, index) => (
              <article
                key={skill}
                className="skill-card glass-card"
                data-reveal
                style={{ '--card-delay': `${index * 60}ms` }}
              >
                <span className="skill-orb" />
                <h3>{skill}</h3>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="experience">
          <div className="section-heading" data-reveal>
            <span className="section-kicker">Experience</span>
            <h2>Hands-on internship experience across frontend, backend, and APIs.</h2>
          </div>
          <article className="glass-card experience-card" data-reveal>
            <div className="experience-header">
              <div>
                <p className="section-kicker">Techolas Technologies</p>
                <h3>Python Full Stack Intern</h3>
              </div>
              <span className="date-chip">August 2025 - March 2026</span>
            </div>
            <div className="timeline-list">
              {experienceHighlights.map((item) => (
                <p key={item}>{item}</p>
              ))}
            </div>
          </article>
        </section>

        <section className="section" id="projects">
          <div className="section-heading" data-reveal>
            <span className="section-kicker">Projects</span>
            <h2>Selected work that demonstrates frontend quality and problem solving.</h2>
          </div>
          <div className="projects-grid">
            {projects.map((project) => (
              <article key={project.title} className="project-card glass-card" data-reveal>
                <div className="project-topline">
                  <span>Featured Project</span>
                  <IconArrow />
                </div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tag-row">
                  {project.stack.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="education">
          <div className="section-heading" data-reveal>
            <span className="section-kicker">Education & Certifications</span>
            <h2>Academic foundation paired with continuous upskilling.</h2>
          </div>
          <div className="two-column-grid">
            <article className="glass-card info-card" data-reveal>
              <span className="section-kicker">Education</span>
              <h3>Bachelor of Computer Application (BCA)</h3>
              <p>Bharathiar University</p>
              <p>CGPA: 6.8</p>
            </article>
            <article className="glass-card info-card" data-reveal>
              <span className="section-kicker">Certifications</span>
              <div className="stacked-list">
                {certifications.map((item) => (
                  <p key={item}>{item}</p>
                ))}
              </div>
            </article>
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <div className="section-heading" data-reveal>
            <span className="section-kicker">Contact</span>
            <h2>Ready for internships, entry-level roles, and impactful developer work.</h2>
          </div>
          <div className="contact-layout">
            <div className="contact-info" data-reveal>
              <article className="glass-card contact-card">
                <span className="icon-shell">
                  <IconMail />
                </span>
                <div>
                  <h3>Email</h3>
                  <a href={`mailto:${contactEmail}`}>
                    {contactEmail}
                  </a>
                </div>
              </article>
              <article className="glass-card contact-card">
                <span className="icon-shell">
                  <IconPhone />
                </span>
                <div>
                  <h3>Phone</h3>
                  <a href="tel:+917025196538">7025196538</a>
                </div>
              </article>
              <article className="glass-card contact-card">
                <span className="icon-shell">
                  <IconLocation />
                </span>
                <div>
                  <h3>Location</h3>
                  <p>Palakkad, Kerala, India</p>
                </div>
              </article>
              <div className="social-row">
                {socialLinks.map((link, index) => (
                  <a
                    key={link.label}
                    className="glass-card social-card"
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    data-reveal
                  >
                    <span className="icon-shell">
                      {index === 0 ? <IconGithub /> : <IconLinkedIn />}
                    </span>
                    <div>
                      <h3>{link.label}</h3>
                      <p>{link.helper}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <form className="glass-card contact-form" onSubmit={handleSubmit} data-reveal>
              <input
                className="honeypot-field"
                type="text"
                name="website"
                tabIndex="-1"
                autoComplete="off"
                aria-hidden="true"
              />
              <div className="input-grid">
                <label>
                  Name
                  <input
                    type="text"
                    name="name"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={handleInputChange}
                    autoComplete="name"
                    minLength="2"
                    maxLength="80"
                    required
                  />
                </label>
                <label>
                  Email
                  <input
                    type="email"
                    name="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={handleInputChange}
                    autoComplete="email"
                    inputMode="email"
                    maxLength="120"
                    required
                  />
                </label>
              </div>
              <label>
                Subject
                <input
                  type="text"
                  name="subject"
                  placeholder="Job opportunity / project discussion"
                  value={formData.subject}
                  onChange={handleInputChange}
                  maxLength="140"
                  required
                />
              </label>
              <label>
                Message
                <textarea
                  name="message"
                  rows="6"
                  placeholder="Tell me about the role, project, or opportunity."
                  value={formData.message}
                  onChange={handleInputChange}
                  minLength="10"
                  maxLength="2000"
                  required
                />
              </label>
              <button className="button button-primary" type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
              {submitMessage.text ? (
                <p
                  className={`form-status form-status-${submitMessage.type}`}
                  aria-live="polite"
                >
                  {submitMessage.text}
                </p>
              ) : null}
              <p className="form-note">
                Messages are sent to
                {' '}
                <a href={`mailto:${contactEmail}`}>
                  {contactEmail}
                </a>
                {' '}
                with built-in email validation and spam protection.
              </p>
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <p>
          Sameer • Python Full Stack Developer • Built for modern developer hiring
        </p>
        <div className="footer-icons">
          <a href="mailto:sameercoranamcode@gmail.com" aria-label="Email Sameer">
            <IconMail />
          </a>
          <a
            href="https://github.com/Sameershamil"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <IconGithub />
          </a>
          <a
            href="https://www.linkedin.com/in/sameer-s-a17890361"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <IconLinkedIn />
          </a>
        </div>
      </footer>
    </div>
  )
}

export default App
