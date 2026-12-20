import { useState, type FormEvent, type ReactNode } from 'react'
import { whatsappLink } from '../../lib/whatsapp'
import { newTabProps } from '../../shared/format'
import { useBrowserValue } from '../../shared/useBrowserValue'
import { BrandFrame } from '../shared/BrandFrame'
import { useCopy, useDinars, useLongDate } from '../shared/copy'
import { Frame } from '../shared/Frame'
import { copy } from './content'
import { courseLanguages, daysUntilStart, levels, maxGroupSize, nextStart, seatsLeft, termPrices, weeks, type CourseLanguage, type Level } from './courses'

const colors = {
  cream: '#fffaf3',
  navy: '#14213d',
  coral: '#ff6b4a',
  butter: '#ffd166',
  sky: '#bde0fe',
  mint: '#b8f2d0',
}

type Course = { language: CourseLanguage; level: Level | null }

// Kalima: a language school's courses, the programme of each level, the next start date
// and sign-up (Sketch's course page and Duolingo's skill grid on Mobbin).
export default function KalimaPage() {
  const [course, setCourse] = useState<Course>({ language: 'english', level: 'A1' })

  function signUpFor(chosen: Course) {
    setCourse(chosen)
    document.getElementById('signup')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <BrandFrame
      display={{ latin: 'Bricolage Grotesque', arabic: 'Tajawal' }}
      body={{ latin: 'Inter', arabic: 'Tajawal' }}
      background={colors.cream}
      ink={colors.navy}
    >
      <Nav />
      <main>
        <Hero />
        <Courses course={course} onChange={setCourse} onSignUp={signUpFor} />
        <Skills />
        <Teachers />
        <LevelTest />
        <SignUp course={course} onChange={setCourse} />
        <Questions />
      </main>
      <Footer />
    </BrandFrame>
  )
}

function Nav() {
  const text = useCopy(copy)
  const links = [
    { href: '#courses', label: text.nav.courses },
    { href: '#skills', label: text.nav.learn },
    { href: '#teachers', label: text.nav.team },
  ]

  return (
    <header className="sticky top-0 z-20 backdrop-blur" style={{ background: `${colors.cream}e8` }}>
      <Frame className="flex h-16 items-center justify-between gap-6">
        <Logo />
        <nav className="hidden gap-7 text-[15px] font-medium md:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="opacity-70 hover:opacity-100">{link.label}</a>
          ))}
        </nav>
        <a href="#signup" className="rounded-full px-5 py-2.5 text-sm font-bold text-white" style={{ background: colors.coral }}>{text.nav.signup}</a>
      </Frame>
    </header>
  )
}

function Logo() {
  return (
    <a href="#top" dir="ltr" className="flex items-center gap-1.5 font-[Bricolage_Grotesque] text-2xl font-extrabold tracking-[-0.04em]">
      <span className="grid size-8 place-items-center rounded-[10px] rounded-bl-sm text-base text-white" style={{ background: colors.navy }}>k</span>
      kalima
    </a>
  )
}

function Hero() {
  const text = useCopy(copy)

  return (
    <section id="top" className="overflow-hidden">
      <Frame className="grid items-center gap-12 py-14 lg:grid-cols-[1.4fr_1fr] lg:py-20">
        <div>
          <p className="text-sm font-semibold" style={{ color: colors.coral }}>{text.hero.eyebrow}</p>
          <h1 className="font-brand mt-4 text-[clamp(3rem,7vw,6.2rem)] leading-[1] font-extrabold tracking-[-0.045em] rtl:leading-[1.35] rtl:tracking-normal">
            {text.hero.title.map((part) => (part.mark ? <MarkedWord key={part.text} color={colors[part.mark]}>{part.text}</MarkedWord> : part.text))}
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed opacity-75">{text.hero.lead}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#courses" className="rounded-full px-6 py-3.5 font-bold text-white" style={{ background: colors.navy }}>{text.hero.primary}</a>
            <a href="#test" className="rounded-full border-2 px-6 py-3 font-bold" style={{ borderColor: colors.navy }}>{text.hero.secondary}</a>
          </div>
        </div>
        <NextStartCard />
      </Frame>
    </section>
  )
}

function MarkedWord({ color, children }: { color: string; children: ReactNode }) {
  return <span className="inline-block -rotate-1 rounded-2xl px-3" style={{ background: color }}>{children}</span>
}

// The next start date as a big, friendly card, with greetings floating around it.
function NextStartCard() {
  const text = useCopy(copy)
  const longDate = useLongDate()
  const [english, french, arabic] = text.hero.bubbles
  const daysLeft = useBrowserValue(daysUntilStart)

  return (
    <div className="relative mx-auto w-full max-w-sm py-10">
      <Bubble className="-top-1 start-0 -rotate-6" background={colors.sky}>{english}</Bubble>
      <Bubble className="end-0 top-6 rotate-6" background={colors.mint}>{french}</Bubble>
      <Bubble className="start-6 -bottom-1 rotate-3" background={colors.butter}>{arabic}</Bubble>
      <div className="rounded-[2rem] p-8 text-white shadow-[0_30px_60px_rgba(20,33,61,0.25)]" style={{ background: colors.navy }}>
        <p className="text-sm opacity-70">{text.hero.startLabel}</p>
        <p className="font-brand mt-3 text-4xl font-extrabold tracking-[-0.03em] rtl:tracking-normal">{longDate(nextStart)}</p>
        <p className="mt-2 inline-block min-h-7 rounded-full px-3 py-1 text-sm font-bold" style={{ background: colors.coral }}>{daysLeft !== null && text.hero.daysLeft(daysLeft)}</p>
      </div>
    </div>
  )
}

function Bubble({ className, background, children }: { className: string; background: string; children: ReactNode }) {
  return (
    <span dir="auto" className={`absolute z-10 rounded-2xl rounded-bl-sm px-4 py-2 text-lg font-bold shadow-sm ${className}`} style={{ background, color: colors.navy }}>
      {children}
    </span>
  )
}

function Courses({ course, onChange, onSignUp }: { course: Course; onChange: (course: Course) => void; onSignUp: (course: Course) => void }) {
  const text = useCopy(copy)
  const level = course.level ?? 'A1'
  const levelText = text.courses.levels[level]

  return (
    <section id="courses" className="scroll-mt-16" style={{ background: '#fff' }}>
      <Frame className="py-20 sm:py-28">
        <p className="text-sm font-semibold" style={{ color: colors.coral }}>{text.courses.eyebrow}</p>
        <h2 className="font-brand mt-2 text-[clamp(2.4rem,5vw,4rem)] leading-none font-extrabold tracking-[-0.04em] rtl:leading-tight rtl:tracking-normal">{text.courses.title}</h2>
        <CoursePicker course={{ ...course, level }} onChange={onChange} />
        <div className="mt-10 grid gap-10 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <p className="text-xl font-semibold">{levelText.goal}</p>
            <Programme level={level} />
          </div>
          <CourseCard course={{ language: course.language, level }} onSignUp={onSignUp} />
        </div>
      </Frame>
    </section>
  )
}

function CoursePicker({ course, onChange }: { course: Course; onChange: (course: Course) => void }) {
  const text = useCopy(copy)

  return (
    <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="inline-flex rounded-full p-1" style={{ background: colors.cream }}>
        {courseLanguages.map((language) => (
          <button key={language} type="button" aria-pressed={course.language === language} onClick={() => onChange({ ...course, language })}
            className="rounded-full px-5 py-2.5 font-bold transition aria-pressed:text-white" style={course.language === language ? { background: colors.navy } : undefined}>
            {text.courses.languages[language]}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        {levels.map((level) => (
          <button key={level} type="button" aria-pressed={course.level === level} onClick={() => onChange({ ...course, level })}
            className="rounded-xl border-2 px-3.5 py-2 text-start transition" style={course.level === level ? { background: colors.butter, borderColor: colors.navy } : { borderColor: `${colors.navy}1f` }}>
            <span className="block font-[Bricolage_Grotesque] text-lg leading-none font-extrabold">{level}</span>
            <span className="text-xs opacity-70">{text.courses.levels[level].name}</span>
          </button>
        ))}
      </div>
    </div>
  )
}

// Three modules of four weeks each; the first one is open.
function Programme({ level }: { level: Level }) {
  const text = useCopy(copy)
  const modules = text.courses.levels[level].modules
  const weeksPerModule = weeks / modules.length

  return (
    <ol className="mt-6 overflow-hidden rounded-2xl border" style={{ borderColor: `${colors.navy}1f` }}>
      {modules.map((module, index) => (
        <li key={`${level}-${module.title}`} className="border-t first:border-t-0" style={{ borderColor: `${colors.navy}1f` }}>
          <details open={index === 0} className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4" style={{ background: colors.cream }}>
              <span className="font-bold">{index + 1}. {module.title}</span>
              <span className="flex items-center gap-3 text-sm opacity-70">
                {text.courses.weeksLabel(index * weeksPerModule + 1, (index + 1) * weeksPerModule)}
                <span aria-hidden="true" className="transition-transform group-open:rotate-180">⌄</span>
              </span>
            </summary>
            <ul className="space-y-2.5 px-5 py-4">
              {module.topics.map((topic, topicIndex) => (
                <li key={topic} className="flex items-center gap-3">
                  <span className="w-8 text-sm tabular-nums opacity-50">{index + 1}.{topicIndex + 1}</span>
                  {topic}
                </li>
              ))}
            </ul>
          </details>
        </li>
      ))}
    </ol>
  )
}

function CourseCard({ course, onSignUp }: { course: { language: CourseLanguage; level: Level }; onSignUp: (course: Course) => void }) {
  const text = useCopy(copy)
  const dinars = useDinars()
  const longDate = useLongDate()
  const seats = seatsLeft[course.language][course.level]
  const rows = [
    { label: text.courses.card.duration, value: text.courses.card.durationValue(weeks) },
    { label: text.courses.card.schedule, value: text.courses.card.scheduleValue },
    { label: text.courses.card.group, value: text.courses.card.groupValue(maxGroupSize) },
    { label: text.courses.card.start, value: longDate(nextStart) },
  ]

  return (
    <aside className="self-start rounded-3xl border-2 p-6 lg:sticky lg:top-24" style={{ borderColor: colors.navy }}>
      <p className="font-brand text-2xl font-extrabold">{text.courses.languages[course.language]} · {course.level}</p>
      <dl className="mt-5 space-y-3 text-[15px]">
        {rows.map((row) => (
          <div key={row.label} className="flex justify-between gap-4 border-b pb-3" style={{ borderColor: `${colors.navy}14` }}>
            <dt className="opacity-60">{row.label}</dt>
            <dd className="text-end font-semibold">{row.value}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-5 flex items-baseline justify-between">
        <span className="opacity-60">{text.courses.card.price}</span>
        <span className="font-brand text-3xl font-extrabold">{dinars(termPrices[course.level])}</span>
      </p>
      {seats <= 5 && <p className="mt-3 rounded-xl px-3 py-2 text-sm font-semibold" style={{ background: '#ffe3dc', color: '#c2401f' }}>{text.courses.card.seats(seats)}</p>}
      <button type="button" onClick={() => onSignUp(course)} className="mt-5 h-13 w-full rounded-full font-bold text-white" style={{ background: colors.coral }}>
        {text.courses.card.cta}
      </button>
    </aside>
  )
}

function Skills() {
  const text = useCopy(copy)
  const tints = [colors.coral, colors.sky, colors.mint, colors.butter]

  return (
    <section id="skills" className="scroll-mt-16" style={{ background: colors.navy, color: '#fff' }}>
      <Frame className="py-20 sm:py-28">
        <div className="text-center">
          <h2 className="font-brand text-[clamp(2.4rem,5vw,4rem)] leading-none font-extrabold tracking-[-0.04em] rtl:leading-tight rtl:tracking-normal">{text.learn.title}</h2>
          <p className="mt-4 text-lg opacity-70">{text.learn.lead}</p>
        </div>
        <ul className="mx-auto mt-12 grid max-w-4xl gap-4 sm:grid-cols-2">
          {text.learn.items.map((item, index) => (
            <li key={item.title} className="flex gap-4 rounded-3xl bg-white p-6" style={{ color: colors.navy }}>
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl font-[Bricolage_Grotesque] text-xl font-extrabold" style={{ background: tints[index] }}>{index + 1}</span>
              <div>
                <h3 className="text-lg font-bold">{item.title}</h3>
                <p className="mt-1 opacity-75">{item.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </Frame>
    </section>
  )
}

function Teachers() {
  const text = useCopy(copy)
  const tints = [colors.sky, colors.butter, colors.mint]

  return (
    <section id="teachers" className="scroll-mt-16">
      <Frame className="py-20 sm:py-28">
        <h2 className="font-brand text-[clamp(2.4rem,5vw,4rem)] leading-none font-extrabold tracking-[-0.04em] rtl:leading-tight rtl:tracking-normal">{text.team.title}</h2>
        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {text.team.items.map((teacher, index) => (
            <li key={teacher.name} className="rounded-3xl p-6" style={{ background: tints[index] }}>
              <span className="grid size-16 place-items-center rounded-full bg-white font-[Bricolage_Grotesque] text-2xl font-extrabold">{initials(teacher.name)}</span>
              <h3 className="mt-6 text-xl font-bold">{teacher.name}</h3>
              <p className="text-sm font-semibold opacity-70">{teacher.role}</p>
              <p className="mt-3 opacity-80">{teacher.text}</p>
            </li>
          ))}
        </ul>
      </Frame>
    </section>
  )
}

function initials(name: string): string {
  return name.split(' ').map((word) => word[0]).join('')
}

function LevelTest() {
  const text = useCopy(copy)

  return (
    <section id="test" className="scroll-mt-16">
      <Frame>
        <div className="flex flex-col items-start justify-between gap-6 rounded-[2rem] p-8 sm:p-12 md:flex-row md:items-center" style={{ background: colors.butter }}>
          <div>
            <h2 className="font-brand text-[clamp(2rem,4vw,3rem)] leading-none font-extrabold tracking-[-0.03em] rtl:leading-tight rtl:tracking-normal">{text.test.title}</h2>
            <p className="mt-3 max-w-xl text-lg opacity-80">{text.test.text}</p>
          </div>
          <a href={whatsappLink(text.test.message)} {...newTabProps} className="shrink-0 rounded-full px-6 py-3.5 font-bold text-white" style={{ background: colors.navy }}>
            {text.test.cta}
          </a>
        </div>
      </Frame>
    </section>
  )
}

// The sign-up form opens on the course chosen above; "I don't know" leads to the level test.
function SignUp({ course, onChange }: { course: Course; onChange: (course: Course) => void }) {
  const text = useCopy(copy)
  const [isSent, setIsSent] = useState(false)

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setIsSent(true)
  }

  return (
    <section id="signup" className="scroll-mt-16">
      <Frame className="grid gap-12 py-20 sm:py-28 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <p className="text-sm font-semibold" style={{ color: colors.coral }}>{text.signup.eyebrow}</p>
          <h2 className="font-brand mt-2 text-[clamp(2.4rem,5vw,4rem)] leading-none font-extrabold tracking-[-0.04em] rtl:leading-tight rtl:tracking-normal">{text.signup.title}</h2>
          <p className="mt-5 max-w-md text-lg opacity-75">{text.signup.lead}</p>
        </div>
        {isSent ? (
          <div role="status" className="rounded-[2rem] p-8 sm:p-10" style={{ background: colors.mint }}>
            <p className="font-brand text-4xl font-extrabold">{text.signup.doneTitle}</p>
            <p className="mt-2 text-lg">{text.signup.doneText}</p>
            <button type="button" onClick={() => setIsSent(false)} className="mt-6 font-semibold underline underline-offset-4">{text.signup.again}</button>
          </div>
        ) : (
          <form onSubmit={submit} className="grid gap-4 rounded-[2rem] bg-white p-6 shadow-[0_20px_60px_rgba(20,33,61,0.08)] sm:grid-cols-2 sm:p-8">
            <Field label={text.signup.name}>
              <input required autoComplete="name" className={inputClass} />
            </Field>
            <Field label={text.signup.phone}>
              <input required type="tel" inputMode="tel" dir="ltr" autoComplete="tel" placeholder="05 / 06 / 07 …" className={`${inputClass} rtl:text-right`} />
            </Field>
            <Field label={text.signup.language}>
              <select value={course.language} onChange={(event) => onChange({ ...course, language: event.target.value as CourseLanguage })} className={inputClass}>
                {courseLanguages.map((language) => <option key={language} value={language}>{text.courses.languages[language]}</option>)}
              </select>
            </Field>
            <Field label={text.signup.level}>
              <select value={course.level ?? ''} onChange={(event) => onChange({ ...course, level: (event.target.value || null) as Level | null })} className={inputClass}>
                {levels.map((level) => <option key={level} value={level}>{level} · {text.courses.levels[level].name}</option>)}
                <option value="">{text.signup.unsure}</option>
              </select>
            </Field>
            <button type="submit" className="h-14 rounded-full font-bold text-white sm:col-span-2" style={{ background: colors.coral }}>{text.signup.submit}</button>
          </form>
        )}
      </Frame>
    </section>
  )
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold">{label}</span>
      {children}
    </label>
  )
}

const inputClass = 'h-12 w-full rounded-xl border-2 border-[#14213d]/12 bg-[#fffaf3] px-3.5 outline-none focus:border-[#ff6b4a]'

function Questions() {
  const text = useCopy(copy)

  return (
    <section className="border-t" style={{ borderColor: `${colors.navy}14` }}>
      <Frame className="grid gap-10 py-20 lg:grid-cols-[1fr_1.6fr]">
        <h2 className="font-brand text-[clamp(2rem,4vw,3rem)] leading-none font-extrabold tracking-[-0.03em] rtl:leading-tight rtl:tracking-normal">{text.faq.title}</h2>
        <div className="space-y-3">
          {text.faq.items.map((item) => (
            <details key={item.question} className="group rounded-2xl bg-white px-5 py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold">
                {item.question}
                <span aria-hidden="true" className="grid size-7 shrink-0 place-items-center rounded-full text-white transition-transform group-open:rotate-45" style={{ background: colors.coral }}>+</span>
              </summary>
              <p className="mt-3 opacity-75">{item.answer}</p>
            </details>
          ))}
        </div>
      </Frame>
    </section>
  )
}

function Footer() {
  const text = useCopy(copy)

  return (
    <footer style={{ background: colors.navy, color: '#fff' }}>
      <Frame className="flex flex-col justify-between gap-4 py-12 sm:flex-row sm:items-center">
        <p dir="ltr" className="font-[Bricolage_Grotesque] text-4xl font-extrabold tracking-[-0.04em]">kalima<span style={{ color: colors.coral }}>.</span></p>
        <p className="opacity-70">{text.footer.tagline}</p>
        <p className="text-sm opacity-50">{text.footer.rights}</p>
      </Frame>
    </footer>
  )
}
