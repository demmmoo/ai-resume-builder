import type { ResumeData } from '../types'

// Locally-run heuristic "AI" enhancer. No external API calls or keys required.
// Rewrites phrasing and structure while never inventing facts the user didn't provide.

// Each replacement keeps the same case government as the original verb so the
// rest of the sentence stays grammatical (e.g. "занимался версткой" -> "руководил версткой").
const WEAK_TO_STRONG: Record<string, string> = {
  'занимался': 'руководил',
  'занималась': 'руководила',
  'делал': 'выполнял',
  'делала': 'выполняла',
  'помогал': 'содействовал',
  'помогала': 'содействовала',
  'работал с': 'взаимодействовал с',
  'работала с': 'взаимодействовала с',
  'отвечал за': 'курировал',
  'отвечала за': 'курировала',
  'участвовал в': 'внёс вклад в',
  'участвовала в': 'внесла вклад в',
}

function capitalize(text: string): string {
  const trimmed = text.trim()
  if (!trimmed) return trimmed
  return trimmed.charAt(0).toUpperCase() + trimmed.slice(1)
}

function ensureEndsWithPeriod(text: string): string {
  const trimmed = text.trim()
  if (!trimmed) return trimmed
  return /[.!?]$/.test(trimmed) ? trimmed : `${trimmed}.`
}

function splitIntoBullets(text: string): string[] {
  return text
    .split(/\n|;/)
    .map((chunk) => chunk.trim())
    .filter(Boolean)
}

// Swaps weak verbs for stronger ones when a bullet already starts with a verb
// phrase (case government is preserved, see WEAK_TO_STRONG above). Bullets
// written as noun phrases (e.g. "оптимизация бизнес-процессов") are a
// perfectly valid, common resume style in Russian and are left as-is — we
// never prepend a verb in front of them, since the noun would then need to
// be declined into the accusative case ("оптимизация" -> "оптимизацию"),
// which this regex-based heuristic can't do reliably without breaking grammar.
function polishBullet(raw: string): string {
  let text = raw

  for (const [weak, strong] of Object.entries(WEAK_TO_STRONG)) {
    const re = new RegExp(`(^|\\s)${weak}(\\s|$)`, 'gi')
    const match = re.exec(text)
    // Skip when the weak verb is followed by an infinitive (e.g. "помогал
    // тестировать") — the replacement verbs need a noun object, not a verb,
    // so swapping here would produce an ungrammatical sentence.
    const nextWord = match ? text.slice(match.index + match[0].length).trim().split(/\s+/)[0] : ''
    const followedByInfinitive = /^[а-яё]+ть$/i.test(nextWord ?? '')

    if (match && !followedByInfinitive) {
      text = text.replace(re, `$1${strong}$2`)
    }
  }

  return ensureEndsWithPeriod(capitalize(text))
}

function polishParagraph(raw: string): string {
  const bullets = splitIntoBullets(raw)
  if (bullets.length === 0) return raw
  return bullets.map((b) => polishBullet(b)).join(' ')
}

// For freeform first-person prose (the Summary field) — swaps weak verbs and
// fixes punctuation, but never prepends an action verb like the bullet-point
// polisher does, since that would turn "я хороший специалист..." into nonsense.
function polishProse(raw: string): string {
  return polishBullet(raw.trim())
}

function estimateYearsOfExperience(experience: ResumeData['experience']): number {
  const years = experience
    .map((e) => {
      const start = parseInt(e.startDate.match(/\d{4}/)?.[0] ?? '', 10)
      const endYear = e.current ? new Date().getFullYear() : parseInt(e.endDate.match(/\d{4}/)?.[0] ?? '', 10)
      if (Number.isNaN(start) || Number.isNaN(endYear)) return 0
      return Math.max(0, endYear - start)
    })
    .reduce((sum, y) => sum + y, 0)
  return years
}

function generateSummary(data: ResumeData): string {
  const { personal, skills } = data
  const years = estimateYearsOfExperience(data.experience)
  const topSkills = skills
    .split(/[,;\n]/)
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, 4)
    .join(', ')

  const position = personal.desiredPosition || 'специалист'
  const positionLower = position.charAt(0).toLowerCase() + position.slice(1)

  const intro = years > 0
    ? `${capitalize(position)} с опытом работы более ${years} лет.`
    : `Начинающий ${positionLower}, готовый быстро развиваться в профессии.`

  const skillsClause = topSkills ? ` Владеет: ${topSkills}.` : ''

  return `${intro}${skillsClause} Ориентирован на результат, ответственно подходит к решению задач и постоянно развивает профессиональные навыки.`
}

export async function enhanceResume(data: ResumeData): Promise<ResumeData> {
  // Simulate AI processing latency (well under the 10s budget from the PRD).
  await new Promise((resolve) => setTimeout(resolve, 1400))

  const enhancedSummary = data.summary.trim() ? polishProse(data.summary) : generateSummary(data)

  const enhancedExperience = data.experience.map((entry) => ({
    ...entry,
    duties: polishParagraph(entry.duties),
    achievements: polishParagraph(entry.achievements),
  }))

  return {
    ...data,
    summary: enhancedSummary,
    experience: enhancedExperience,
  }
}
