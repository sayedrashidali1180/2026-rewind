import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'framer-motion'
import { Code2, Globe2, Mail, Music2, Network, Pause, Phone, Play, Share2, Volume2, VolumeX } from 'lucide-react'
import { useRef, useState } from 'react'
import './App.css'

type Screen = 'opening' | 'graduation' | 'creator' | 'learner' | 'reality' | 'finale'

const TOTAL_SCREENS = 6
const SCREEN_NUMBERS: Record<Screen, number> = {
  opening: 1,
  graduation: 2,
  creator: 3,
  learner: 4,
  reality: 5,
  finale: 6,
}

function App() {
  const [screen, setScreen] = useState<Screen>('opening')
  const [musicPlaying, setMusicPlaying] = useState(false)
  const [musicMuted, setMusicMuted] = useState(false)
  const [musicUnavailable, setMusicUnavailable] = useState(false)
  const [shareMessage, setShareMessage] = useState('')
  const audioRef = useRef<HTMLAudioElement>(null)
  const prefersReducedMotion = useReducedMotion()
  const currentPage = String(SCREEN_NUMBERS[screen]).padStart(2, '0')
  const totalPages = String(TOTAL_SCREENS).padStart(2, '0')

  const toggleMusicPlayback = async () => {
    const audio = audioRef.current
    if (!audio) return

    if (!audio.paused) {
      audio.pause()
      return
    }

    setMusicUnavailable(false)
    try {
      await audio.play()
    } catch {
      setMusicUnavailable(true)
      setMusicPlaying(false)
    }
  }

  const shareStory = async () => {
    const shareData = {
      title: document.title,
      text: document.querySelector<HTMLMetaElement>('meta[name="description"]')?.content ?? '2026 Rewind — My Year, My Story.',
      url: window.location.href,
    }

    const copyStoryLink = async () => {
      if (typeof navigator.clipboard?.writeText === 'function') {
        await navigator.clipboard.writeText(shareData.url)
        return
      }

      const input = document.createElement('textarea')
      input.value = shareData.url
      input.setAttribute('readonly', '')
      input.style.position = 'fixed'
      input.style.opacity = '0'
      document.body.append(input)
      input.select()
      const copied = document.execCommand('copy')
      input.remove()
      if (!copied) throw new Error('Clipboard copy unavailable')
    }

    if (typeof navigator.share === 'function') {
      try {
        await navigator.share(shareData)
        setShareMessage('Thanks for sharing.')
        window.setTimeout(() => setShareMessage(''), 2800)
        return
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') return
      }
    }

    try {
      await copyStoryLink()
      setShareMessage('Link copied to clipboard.')
    } catch {
      setShareMessage('Unable to share this link in your browser.')
    }
    window.setTimeout(() => setShareMessage(''), 2800)
  }

  return (
    <MotionConfig reducedMotion="user">
    <main className={`rewind-screen${screen === 'opening' ? ' rewind-opening' : ''}`}>
      <div className="ambient ambient-purple" aria-hidden="true" />
      <div className="ambient ambient-blue" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />

      <AnimatePresence mode="wait" initial={false}>
      {screen === 'opening' ? <motion.section
        key="opening"
        className="story-card"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.16, delayChildren: 0.18 } },
        }}
      >
        <motion.div
          className="eyebrow"
          variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="eyebrow-line" />
          <span>MY PERSONAL YEAR IN REVIEW</span>
          <span className="eyebrow-line" />
        </motion.div>

        <motion.h1
          variants={{ hidden: { opacity: 0, y: 28, scale: 0.98 }, visible: { opacity: 1, y: 0, scale: 1 } }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        >
          2026 <span>REWIND</span>
        </motion.h1>

        <motion.p
          className="subtitle"
          variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          My Year. My Story.
        </motion.p>

        <motion.p
          className="description"
          variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          A year of learning, building, struggling, and moving forward.
        </motion.p>

        <motion.button
          className="replay-button"
          type="button"
          onClick={() => setScreen('graduation')}
          variants={{ hidden: { opacity: 0, y: 12, scale: 0.96 }, visible: { opacity: 1, y: 0, scale: 1 } }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ scale: 1.045, y: -2 }}
          whileTap={{ scale: 0.97 }}
        >
          <span>REPLAY MY YEAR</span>
          <span className="button-arrow" aria-hidden="true">↗</span>
        </motion.button>

        <motion.p
          className="footnote"
          variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          Every journey has a story. Here&apos;s mine.
        </motion.p>
      </motion.section> : screen === 'graduation' ? <motion.section
        key="graduation"
        className="graduation-card"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 1.03 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        aria-labelledby="graduation-title"
      >
        <div className="graduation-art" aria-hidden="true">
          <div className="cap-glow" />
          <svg className="graduation-cap" viewBox="0 0 280 180" fill="none">
            <path d="M20 60 140 15l120 45-120 47L20 60Z" fill="url(#capTop)" stroke="rgba(228,218,255,.8)" strokeWidth="2" />
            <path d="M70 82v43c39 29 101 29 140 0V82l-70 27-70-27Z" fill="url(#capSide)" stroke="rgba(198,177,255,.6)" strokeWidth="2" />
            <path d="M260 60v65" stroke="#bda4ff" strokeWidth="3" />
            <circle cx="260" cy="130" r="7" fill="#c7b2ff" />
            <path d="M254 136c-9 11-8 21-6 28m12-28c9 11 8 21 6 28" stroke="#ae8cff" strokeWidth="2" strokeLinecap="round" />
            <defs>
              <linearGradient id="capTop" x1="31" y1="23" x2="244" y2="98" gradientUnits="userSpaceOnUse"><stop stopColor="#a88aff"/><stop offset=".55" stopColor="#6545c5"/><stop offset="1" stopColor="#3270d5"/></linearGradient>
              <linearGradient id="capSide" x1="71" y1="86" x2="207" y2="156" gradientUnits="userSpaceOnUse"><stop stopColor="#39266f"/><stop offset="1" stopColor="#151a37"/></linearGradient>
            </defs>
          </svg>
        </div>
        <motion.p className="chapter-label" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .12 }}>CHAPTER 01 — A NEW BEGINNING</motion.p>
        <motion.h1 id="graduation-title" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .22, duration: .65 }}>ONE CHAPTER CLOSED.<br />ANOTHER BEGAN.</motion.h1>
        <motion.p className="graduation-year" initial={{ opacity: 0, scale: .85 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: .38, duration: .7, ease: [.22, 1, .36, 1] }}>2026</motion.p>
        <motion.div className="achievement" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .53, duration: .65 }}>
          <p className="degree">B.E. Computer Science &amp; Engineering</p>
          <p className="university">Sathyabama University</p>
        </motion.div>
        <motion.p className="graduation-message" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .68, duration: .65 }}>Years of learning, assignments, deadlines and memories led to this moment. In 2026, I completed my engineering journey and stepped into a new chapter of life.</motion.p>
        <motion.p className="closing-line" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .85, duration: .65 }}>From being a student to figuring out what comes next.</motion.p>
        <div className="chapter-navigation">
          <motion.button className="back-button" type="button" onClick={() => setScreen('opening')} whileHover={{ scale: 1.04, y: -2 }} whileTap={{ scale: .97 }}><span aria-hidden="true">←</span> BACK</motion.button>
          <motion.button className="replay-button next-button" type="button" onClick={() => setScreen('creator')} whileHover={{ scale: 1.04, y: -2 }} whileTap={{ scale: .97 }}>NEXT <span className="button-arrow" aria-hidden="true">↗</span></motion.button>
        </div>
      </motion.section> : null}
      {screen === 'creator' && <motion.section key="creator" className="creator-screen" initial={{ opacity: 0, scale: .975 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.02 }} transition={{ duration: .55, ease: [.22, 1, .36, 1] }} aria-labelledby="creator-title">
        <header className="creator-intro">
          <motion.p className="chapter-label" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .12 }}>CHAPTER 02 — THE CREATOR</motion.p>
          <motion.h1 id="creator-title" initial={{ opacity: 0, y: 24, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ delay: .2, duration: .7, ease: [.22, 1, .36, 1] }}>I DIDN&apos;T JUST LEARN.<br /><span>I BUILT.</span></motion.h1>
          <motion.p className="creator-description" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .34, duration: .65 }}>From ideas in my head to projects on my screen, I spent this year turning imagination into something real.</motion.p>
          <motion.div className="creator-index" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .5 }}><span>SELECTED PROJECTS</span><i /><span>01 — 04</span></motion.div>
        </header>

        <div className="project-grid">
          <motion.article className="project-panel" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .34, duration: .65 }} whileHover={{ y: -5 }}>
            <div className="project-preview"><img src="/images/sales-dashboard.png" alt="Sales Executive Performance Dashboard preview" loading="lazy" /></div>
            <div className="project-copy">
              <div className="project-topline"><span>01 / DATA ANALYTICS</span><span className="project-light" /></div>
              <h2>Sales Performance Analytics Dashboard</h2>
              <p>An end-to-end data analytics project analyzing 9,994 sales records using Python, Pandas, PostgreSQL and Power BI.</p>
              <div className="project-tech"><span>Python</span><span>Pandas</span><span>PostgreSQL</span><span>Power BI</span></div>
            </div>
          </motion.article>

          <motion.article className="project-panel" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .46, duration: .65 }} whileHover={{ y: -5 }}>
            <div className="project-preview"><img src="/images/customer-churn.png" alt="Customer Churn and Retention Analytics dashboard preview" loading="lazy" /></div>
            <div className="project-copy">
              <div className="project-topline"><span>02 / CUSTOMER ANALYTICS</span><span className="project-light" /></div>
              <h2>Customer Churn &amp; Retention Analytics</h2>
              <p>Analyzed a telecom company&apos;s customer base (7,043 accounts) using Python and SQL to uncover churn drivers and revenue at risk. Visualized findings in Power BI, identifying a 26.54% churn rate and $139,130.85 in monthly revenue at risk.</p>
              <div className="project-tech"><span>Python</span><span>SQL</span><span>Power BI</span><span>DAX</span></div>
            </div>
          </motion.article>

          <motion.article className="project-panel" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .58, duration: .65 }} whileHover={{ y: -5 }}>
            <div className="project-preview"><img src="/images/sahideploy.png" alt="SahiDeploy website preview" loading="lazy" /></div>
            <div className="project-copy">
              <div className="project-topline"><span>03 / CLOUD PLATFORM</span><span className="project-light" /></div>
              <h2>SahiDeploy</h2>
              <p>A full-stack cloud deployment platform featuring secure role-based access, automation, real-time monitoring and cloud deployment.</p>
              <div className="project-tech"><span>React</span><span>Node.js</span><span>PostgreSQL</span><span>Docker</span></div>
            </div>
          </motion.article>

          <motion.article className="project-panel" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .7, duration: .65 }} whileHover={{ y: -5 }}>
            <div className="project-preview"><img src="/images/student-project.png" alt="Student-Led-Initiative login page preview" loading="lazy" /></div>
            <div className="project-copy">
              <div className="project-topline"><span>04 / STUDENT INITIATIVE</span><span className="project-light" /></div>
              <h2>Student-Led-Initiative</h2>
              <p>A technology-driven web and mobile platform designed to empower students to fundraise for children suffering from blood cancer.</p>
              <div className="project-tech"><span>Donation Tracking</span><span>Transparency</span><span>Dashboards</span></div>
            </div>
          </motion.article>
        </div>

        <footer className="creator-navigation">
          <motion.button className="back-button" type="button" onClick={() => setScreen('graduation')} whileHover={{ scale: 1.04, y: -2 }} whileTap={{ scale: .97 }}><span aria-hidden="true">←</span> BACK</motion.button>
          <motion.button className="replay-button next-button" type="button" onClick={() => setScreen('learner')} whileHover={{ scale: 1.04, y: -2 }} whileTap={{ scale: .97 }}>NEXT <span className="button-arrow" aria-hidden="true">↗</span></motion.button>
        </footer>
      </motion.section>}
      {screen === 'learner' && <motion.section key="learner" className="learner-screen" initial={{ opacity: 0, scale: .975 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.02 }} transition={{ duration: .55, ease: [.22, 1, .36, 1] }} aria-labelledby="learner-title">
        <header className="learner-intro">
          <motion.p className="chapter-label" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .12 }}>CHAPTER 03 — THE LEARNER</motion.p>
          <motion.h1 id="learner-title" initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .2, duration: .7, ease: [.22, 1, .36, 1] }}>I WAS STILL FIGURING<br /><span>OUT MY PATH.</span></motion.h1>
          <motion.p className="learner-lede" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .33, duration: .65 }}>Graduation wasn&apos;t the finish line. It was the beginning of discovering what I wanted to become.</motion.p>
        </header>

        <div className="path-grid">
          <motion.article className="path-card qa-card" initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .32, duration: .62 }} whileHover={{ y: -4 }}>
            <div className="path-top"><span className="path-number">01</span><div><span className="path-category">QUALITY ASSURANCE</span><h2>SOFTWARE TESTING</h2></div><span className="path-spark" /></div>
            <div className="qa-dashboard" aria-label="Illustrative quality assurance dashboard">
              <div className="qa-window"><div className="qa-toolbar"><b>TEST RUN / OVERVIEW</b><span>SESSION 024</span></div><div className="qa-stats"><div><small>TEST CASES</small><strong>24</strong></div><div><small>PASSED</small><strong className="qa-good">18</strong></div><div><small>ISSUES FOUND</small><strong className="qa-warn">03</strong></div></div><div className="qa-flow"><span>PLAN</span><i /><span>EXECUTE</span><i /><span>REPORT</span></div><div className="qa-case"><b className="qa-status pass">✓</b><span>Login with valid credentials</span><small>PASS</small></div><div className="qa-case"><b className="qa-status fail">!</b><span>Reset password link expiry</span><small>REVIEW</small></div></div>
            </div>
            <p className="path-description">Started exploring software testing, learning manual testing concepts, test cases, test scenarios, bug reporting and the software testing life cycle.</p>
            <div className="path-skills"><span>Manual testing</span><span>Test cases &amp; scenarios</span><span>Bug reporting</span><span>STLC &amp; SDLC</span><span>API testing fundamentals</span></div>
          </motion.article>

          <motion.article className="path-card automation-card" initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .46, duration: .62 }} whileHover={{ y: -4 }}>
            <div className="path-top"><span className="path-number">02</span><div><span className="path-category">AUTOMATION TEST ENGINEER</span><h2>AUTOMATION TESTING</h2></div><span className="path-spark" /></div>
            <div className="automation-workspace" aria-label="Illustrative browser automation workspace">
              <div className="auto-browser"><span /><span /><span /><b>localhost / sign-in</b></div>
              <div className="auto-editor"><div className="editor-tabs">explore.spec.ts <i>×</i></div><pre><b>01</b> <i>describe</i>(<em>'sign-in flow'</em>, () =&gt; {'{'}<br /><b>02</b> &nbsp; <i>test</i>(<em>'opens account'</em>, <i>async</i> () =&gt; {'{'}<br /><b>03</b> &nbsp;&nbsp; <u>await</u> page.<strong>goto</strong>(<em>'/sign-in'</em>)<br /><b>04</b> &nbsp;&nbsp; <u>await</u> page.<strong>click</strong>(<em>'Continue'</em>)<br /><b>05</b> {'}'})<br /><b>06</b> {'}'})</pre><div className="run-indicator"><i /> EXPLORING AUTOMATION FLOW <span>›</span></div></div>
            </div>
            <p className="path-description">Explored automation testing as a career direction and started understanding the skills and programming foundations needed to automate software testing.</p>
            <div className="path-skills"><span>Selenium exploration</span><span>Automation concepts</span><span>Programming fundamentals</span><span>Career exploration</span></div>
          </motion.article>

          <motion.article className="path-card analytics-card" initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .6, duration: .62 }} whileHover={{ y: -4 }}>
            <div className="path-top"><span className="path-number">03</span><div><span className="path-category">DATA AND INSIGHTS</span><h2>DATA ANALYTICS</h2></div><span className="path-spark" /></div>
            <div className="analytics-dashboard" aria-label="Illustrative data analytics dashboard">
              <div className="analytics-head"><b>INSIGHT / OVERVIEW</b><span>▾ This quarter</span></div>
              <div className="analytics-kpis"><div><small>OVERVIEW</small><strong>Signals <i>↗</i></strong></div><div><small>ENGAGEMENT</small><strong>+18.4%</strong></div><div><small>SEGMENTS</small><strong>04</strong></div></div>
              <div className="analytics-chart"><div className="chart-y"><span>100</span><span>50</span><span>0</span></div><div className="chart-plot"><i /><i /><i /><i /><i /><i /><svg viewBox="0 0 300 90" preserveAspectRatio="none"><path d="M0 72 C30 68 31 49 62 54 S96 72 123 44 S163 55 190 30 S224 47 248 20 S278 26 300 8" /></svg></div></div>
              <div className="chart-months"><span>JAN</span><span>FEB</span><span>MAR</span><span>APR</span><span>MAY</span><span>JUN</span></div>
            </div>
            <p className="path-description">Explored data analytics and learned how dashboards and visualizations can turn raw information into useful insights.</p>
            <div className="path-skills"><span>Power BI exploration</span><span>Data visualization</span><span>Dashboard design</span><span>Slicers &amp; reports</span></div>
          </motion.article>
        </div>

        <motion.aside className="learner-reflection" initial={{ opacity: 0, scale: .98 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, amount: .35 }} transition={{ duration: .8 }}>
          <div className="reflection-glow" />
          <span className="reflection-kicker">A NOTE TO MYSELF</span>
          <p className="reflection-first">Some days I felt confident. Some days I forgot what I had learned. Some days I wondered if I was falling behind.</p>
          <p className="reflection-answer">But I kept exploring.<br />I kept learning. I kept trying.</p>
          <span className="reflection-rule" />
        </motion.aside>

        <footer className="learner-navigation">
          <motion.button className="back-button" type="button" onClick={() => setScreen('creator')} whileHover={{ scale: 1.04, y: -2 }} whileTap={{ scale: .97 }}><span aria-hidden="true">←</span> BACK</motion.button>
          <motion.button className="replay-button next-button" type="button" onClick={() => setScreen('reality')} whileHover={{ scale: 1.04, y: -2 }} whileTap={{ scale: .97 }}>NEXT <span className="button-arrow" aria-hidden="true">↗</span></motion.button>
        </footer>
      </motion.section>}
      {screen === 'reality' && <motion.section key="reality" className="reality-screen" initial={{ opacity: 0, scale: .975 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.02 }} transition={{ duration: .55, ease: [.22, 1, .36, 1] }} aria-labelledby="reality-title">
        <header className="reality-intro">
          <motion.p className="chapter-label" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .1 }}>CHAPTER 04 — THE REALITY</motion.p>
          <motion.h1 id="reality-title" initial={{ opacity: 0, y: 23 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .18, duration: .7, ease: [.22, 1, .36, 1] }}>NOT EVERYTHING WENT<br /><span>AS PLANNED.</span></motion.h1>
          <motion.p className="reality-lede" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .31, duration: .65 }}>Behind every project, every new skill and every attempt, there was a reality I didn&apos;t always talk about.</motion.p>
        </header>

        <motion.section className="job-search-section" initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .7 }} aria-labelledby="job-search-title">
          <div className="night-scene" aria-hidden="true">
            <div className="night-window"><i /><i /><i /><i /><b /></div>
            <div className="scene-glow" />
            <div className="application-stack"><div className="application-card"><i /><b /><span /><small /></div><div className="application-card"><i /><b /><span /><small /></div><div className="application-card"><i /><b /><span /><small /></div><div className="search-line">⌕ &nbsp; exploring opportunities</div></div>
            <div className="desk-lamp"><i /><b /><span /></div>
            <div className="desk-surface" />
            <div className="desk-person"><i /><b /><span /></div>
            <div className="desk-monitor"><div /><i /></div>
            <div className="desk-keyboard" />
          </div>
          <div className="job-search-copy">
            <span className="section-kicker">01 / THE JOB SEARCH</span>
            <h2 id="job-search-title">THE FIRST JOB<br /><span>IS STILL A DREAM.</span></h2>
            <p>I completed my engineering degree, explored different technologies, worked on projects and kept trying. But getting my first opportunity in IT hasn&apos;t been easy.</p>
          </div>
        </motion.section>

        <section className="struggle-section" aria-label="The internal struggle">
          <span className="section-kicker">02 / THE INTERNAL STRUGGLE</span>
          <div className="struggle-lines">
            <motion.p initial={{ opacity: 0, x: -18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: .7 }} transition={{ duration: .6 }}>Sometimes, I forgot what I had learned.</motion.p>
            <motion.p initial={{ opacity: 0, x: -18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: .7 }} transition={{ duration: .6, delay: .12 }}>Sometimes, I questioned my own abilities.</motion.p>
            <motion.p initial={{ opacity: 0, x: -18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: .7 }} transition={{ duration: .6, delay: .24 }}>Sometimes, it felt like everyone else was moving ahead.</motion.p>
          </div>
        </section>

        <motion.section className="truth-section" initial={{ opacity: 0, scale: .985 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, amount: .35 }} transition={{ duration: .7 }}>
          <span className="section-kicker">03 / THE TRUTH</span>
          <h2>I WASN&apos;T <span>STANDING STILL.</span></h2>
          <p>Even when progress wasn&apos;t visible, I was still learning, experimenting, building and trying to move forward.</p>
          <div className="truth-line" />
        </motion.section>

        <motion.section className="memory-section" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .18 }} transition={{ duration: .7 }} aria-labelledby="memory-title">
          <div className="memory-copy">
            <span className="section-kicker">04 / THE MEMORIES I COULDN&apos;T BRING</span>
            <h2 id="memory-title">SOME MEMORIES<br /><span>ARE STILL MISSING.</span></h2>
            <p>My phone broke, and some of my personal photos and memories are still out of reach. I couldn&apos;t include all the moments I wanted in this rewind.</p>
            <p className="memory-closing">But a missing photo doesn&apos;t mean the moment didn&apos;t matter.</p>
          </div>
          <div className="memory-art" aria-hidden="true">
            <div className="memory-halo" />
            <div className="memory-frame frame-one" /><div className="memory-frame frame-two" /><div className="memory-frame frame-three" />
            <svg className="broken-phone" viewBox="0 0 160 270" fill="none">
              <path d="M43 9h73c9 0 16 7 16 16v217c0 9-7 16-16 16H43c-9 0-16-7-16-16V25c0-9 7-16 16-16Z" fill="url(#phoneShell)" stroke="rgba(222,209,255,.63)" strokeWidth="2" />
              <path d="M45 27h69v193H45z" fill="rgba(14,13,24,.9)" stroke="rgba(197,174,255,.25)" />
              <path d="m87 27-13 44 22 21-28 36 18 29-25 63" stroke="rgba(200,180,255,.62)" strokeWidth="1.5" />
              <path d="m78 71 17-5m-27 62 28-36m-10 65 18-13" stroke="rgba(151,151,255,.38)" strokeWidth="1" />
              <rect x="68" y="15" width="24" height="3" rx="1.5" fill="rgba(220,211,240,.48)" />
              <circle cx="80" cy="235" r="5" stroke="rgba(220,211,240,.38)" />
              <defs><linearGradient id="phoneShell" x1="27" y1="9" x2="139" y2="258" gradientUnits="userSpaceOnUse"><stop stopColor="#39304e"/><stop offset=".55" stopColor="#171522"/><stop offset="1" stopColor="#292841"/></linearGradient></defs>
            </svg>
            <span className="memory-speck speck-one" /><span className="memory-speck speck-two" /><span className="memory-speck speck-three" />
          </div>
        </motion.section>

        <motion.section className="final-truth" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .5 }} transition={{ duration: .8 }}>
          <span className="section-kicker">AND STILL, I KEPT GOING</span>
          <h2>2026 DIDN&apos;T GIVE ME<br />EVERYTHING I WANTED.<br /><span>BUT IT DIDN&apos;T STOP ME FROM TRYING.</span></h2>
          <div className="truth-line" />
        </motion.section>

        <footer className="reality-navigation">
          <motion.button className="back-button" type="button" onClick={() => setScreen('learner')} whileHover={{ scale: 1.04, y: -2 }} whileTap={{ scale: .97 }}><span aria-hidden="true">←</span> BACK</motion.button>
          <motion.button className="replay-button next-button" type="button" onClick={() => setScreen('finale')} whileHover={{ scale: 1.04, y: -2 }} whileTap={{ scale: .97 }}>NEXT <span className="button-arrow" aria-hidden="true">↗</span></motion.button>
        </footer>
      </motion.section>}
      {screen === 'finale' && <motion.section key="finale" className="finale-screen" initial={{ opacity: 0, scale: .975 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.02 }} transition={{ duration: .6, ease: [.22, 1, .36, 1] }} aria-labelledby="finale-title">
        <header className="finale-opening">
          <motion.p className="chapter-label" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .12 }}>CHAPTER 05 — THE NEXT CHAPTER</motion.p>
          <motion.h1 id="finale-title" initial={{ opacity: 0, y: 24, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ delay: .2, duration: .75, ease: [.22, 1, .36, 1] }}>THE STORY DOESN&apos;T<br /><span>END HERE.</span></motion.h1>
          <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .35, duration: .65 }}>2026 taught me patience. 2027 is where I turn that patience into progress.</motion.p>
        </header>

        <section className="carry-section" aria-labelledby="carry-title">
          <motion.div className="finale-section-heading" initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .65 }} transition={{ duration: .55 }}>
            <span className="finale-kicker">WHAT I&apos;M CARRYING FORWARD</span><h2 id="carry-title">I take it all with me.</h2>
          </motion.div>
          <div className="carry-grid">
            {[
              { number: '01', title: 'KNOWLEDGE', copy: 'Everything I learned, every concept I explored and every skill I worked to develop.', accent: 'knowledge' },
              { number: '02', title: 'EXPERIENCE', copy: 'Every project, experiment, mistake and lesson that helped me grow.', accent: 'experience' },
              { number: '03', title: 'PERSISTENCE', copy: 'Even when things were difficult, I kept trying.', accent: 'persistence' },
              { number: '04', title: 'AMBITION', copy: 'The determination to turn my learning into an opportunity.', accent: 'ambition' },
            ].map((item, index) => <motion.article key={item.number} className={`carry-card carry-${item.accent}`} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .25 }} transition={{ delay: index * .09, duration: .55 }} whileHover={{ y: -4 }}>
              <span className="carry-number">{item.number}</span><span className="carry-orb" /><h3>{item.title}</h3><p>{item.copy}</p>
            </motion.article>)}
          </div>
        </section>

        <motion.section className="dream-section" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .12 }} transition={{ duration: .75 }} aria-labelledby="dream-title">
          <div className="sunrise-scene" aria-hidden="true">
            <div className="horizon-haze" /><div className="sunrise-sun" />
            <div className="sun-rays"><i /><i /><i /><i /><i /></div>
            <div className="distant-ridge ridge-back" /><div className="distant-ridge ridge-front" />
            <div className="future-person"><i /><b /></div>
            <div className="horizon-path" />
            <span className="scene-star star-a" /><span className="scene-star star-b" /><span className="scene-star star-c" />
          </div>
          <div className="dream-copy">
            <span className="finale-kicker">THE DREAM / 2027</span>
            <h2 id="dream-title">2027, I&apos;M COMING<br /><span>FOR MY FIRST JOB.</span></h2>
            <p>My goal is simple: secure my first opportunity in IT, keep improving my skills, gain real-world experience and prove to myself that all this effort was worth it.</p>
          </div>
        </motion.section>

        <motion.section className="letter-section" initial={{ opacity: 0, scale: .985 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, amount: .3 }} transition={{ duration: .7 }}>
          <span className="finale-kicker">A MESSAGE TO MYSELF</span>
          <h2>TO THE VERSION OF ME<br /><span>WHO KEPT TRYING...</span></h2>
          <p>You may not have everything figured out yet. You may still be waiting for that first opportunity. But look at how far you&apos;ve come.</p>
          <strong>Keep building. Keep learning. Keep believing.</strong>
        </motion.section>

        <motion.section className="finale-end" initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .3 }} transition={{ duration: .8 }}>
          <div className="finale-end-glow" />
          <span className="finale-kicker">THE NEXT CHAPTER IS MINE TO WRITE</span>
          <h2>2026 WAS MY CHAPTER<br />OF <span>BECOMING.</span></h2>
          <h2 className="breakthrough-line">2027 WILL BE MY CHAPTER<br />OF <span>BREAKTHROUGH.</span></h2>
          <p className="final-signature">MY YEAR. MY STORY. MY NEXT CHAPTER.</p>
          <motion.button className="replay-button finale-replay" type="button" onClick={() => setScreen('opening')} whileHover={{ scale: 1.045, y: -2 }} whileTap={{ scale: .97 }}>
            <span>REPLAY MY YEAR</span><span className="button-arrow" aria-hidden="true">↺</span>
          </motion.button>
          <motion.button className="back-button finale-back" type="button" onClick={() => setScreen('reality')} whileHover={{ scale: 1.04, y: -2 }} whileTap={{ scale: .97 }}><span aria-hidden="true">←</span> BACK</motion.button>
        </motion.section>

        <motion.section className="connect-section" initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .7 }} aria-labelledby="connect-title">
          <div className="connect-profile">
            <img className="connect-portrait" src="/images/profile-photo.png" alt="Portrait of Sayed Rashid Ali" loading="lazy" />
            <div className="connect-intro">
              <span className="finale-kicker">LET&apos;S CONNECT</span>
              <h2 id="connect-title">2027, I&apos;M COMING<br /><span>FOR MY FIRST JOB.</span></h2>
              <h3>SAYED RASHID ALI</h3>
              <p>Computer Science &amp; Engineering Graduate | Aspiring IT Professional</p>
            </div>
          </div>

          <nav className="contact-links" aria-label="Contact and professional profiles">
            <a className="contact-link" href="mailto:sayedrashidalicse180@gmail.com"><Mail size={17} aria-hidden="true" /><span><small>EMAIL</small><strong>sayedrashidalicse180@gmail.com</strong></span></a>
            <a className="contact-link" href="tel:+917061878784"><Phone size={17} aria-hidden="true" /><span><small>PHONE</small><strong>7061868784</strong></span></a>
            <a className="contact-link" href="https://sayed-portfolio.onrender.com/" target="_blank" rel="noopener noreferrer"><Globe2 size={17} aria-hidden="true" /><span><small>PORTFOLIO</small><strong>Visit portfolio</strong></span></a>
            <a className="contact-link" href="https://github.com/sayedrashidali1180/" target="_blank" rel="noopener noreferrer"><Code2 size={17} aria-hidden="true" /><span><small>GITHUB</small><strong>GitHub profile</strong></span></a>
            <a className="contact-link" href="https://www.linkedin.com/in/sayed-rashid-ali-8a3383392/" target="_blank" rel="noopener noreferrer"><Network size={17} aria-hidden="true" /><span><small>LINKEDIN</small><strong>LinkedIn profile</strong></span></a>
          </nav>
        </motion.section>
      </motion.section>}
      </AnimatePresence>

      {screen === 'opening' && !prefersReducedMotion && Array.from({ length: 12 }, (_, index) => (
        <motion.span
          key={`opening-particle-${index}`}
          className="opening-particle"
          aria-hidden="true"
          style={{ left: `${8 + (index * 29) % 84}%`, top: `${13 + (index * 43) % 74}%` }}
          animate={{ y: [0, -13, 0], opacity: [0.04, 0.24, 0.04], scale: [1, 1.15, 1] }}
          transition={{ duration: 9 + (index % 5) * 1.8, delay: index * 0.28, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}

      {screen === 'opening' && <div className="opening-start-hint" aria-hidden="true"><small>YOUR STORY AWAITS</small><i /><span /></div>}

      <motion.div
        className="orbit orbit-one"
        aria-hidden="true"
        animate={{ rotate: 360 }}
        transition={{ duration: 90, repeat: Infinity, ease: 'linear' }}
      >
        <span />
      </motion.div>
      {!prefersReducedMotion && (screen === 'graduation' || screen === 'creator' || screen === 'learner' || screen === 'reality' || screen === 'finale') && Array.from({ length: screen === 'finale' ? 12 : 18 }, (_, index) => (
        <motion.span key={index} className="particle" aria-hidden="true" style={{ left: `${8 + (index * 37) % 86}%`, top: `${12 + (index * 53) % 76}%` }} animate={{ y: [0, -16, 0], opacity: [.18, .7, .18], scale: [1, 1.35, 1] }} transition={{ duration: 3.2 + (index % 5) * .6, delay: (index % 7) * .22, repeat: Infinity, ease: 'easeInOut' }} />
      ))}
      <motion.div
        className="orbit orbit-two"
        aria-hidden="true"
        animate={{ rotate: -360 }}
        transition={{ duration: 120, repeat: Infinity, ease: 'linear' }}
      >
        <span />
      </motion.div>

      <div className="corner-mark" aria-hidden="true">
        <span>{currentPage}</span><i>/</i><span>{totalPages}</span>
      </div>

      <audio
        ref={audioRef}
        src="/audio/rewind-theme.mp3"
        loop
        preload="none"
        muted={musicMuted}
        onPlay={() => { setMusicPlaying(true); setMusicUnavailable(false) }}
        onPause={() => setMusicPlaying(false)}
        onError={() => { setMusicPlaying(false); setMusicUnavailable(true) }}
      />
      <div className="share-control">
        <button className="share-button" type="button" onClick={shareStory} aria-label="Share 2026 Rewind" title="Share 2026 Rewind">
          <Share2 size={16} aria-hidden="true" />
        </button>
        {shareMessage && <span className="share-message" role="status">{shareMessage}</span>}
      </div>
      <div className={`music-control${musicPlaying ? ' is-playing' : ''}`} role="group" aria-label="Background music controls">
        <Music2 className="music-symbol" size={15} aria-hidden="true" />
        <span className="music-bars" aria-hidden="true"><i /><i /><i /></span>
        <button
          type="button"
          className="music-button"
          onClick={toggleMusicPlayback}
          aria-label={musicPlaying ? 'Pause background music' : 'Play background music'}
          title={musicPlaying ? 'Pause background music' : 'Play background music'}
        >
          {musicPlaying ? <Pause size={15} /> : <Play size={15} />}
        </button>
        <button
          type="button"
          className="music-button"
          onClick={() => setMusicMuted((muted) => !muted)}
          aria-label={musicMuted ? 'Unmute background music' : 'Mute background music'}
          aria-pressed={musicMuted}
          title={musicMuted ? 'Unmute background music' : 'Mute background music'}
        >
          {musicMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
        </button>
        {musicUnavailable && <span className="music-message" role="status">Background music couldn&apos;t be played. Check public/audio/rewind-theme.mp3 and try again.</span>}
      </div>
    </main>
    </MotionConfig>
  )
}

export default App
