import { forwardRef, useLayoutEffect, useRef, type ChangeEvent } from 'react'
import { useResume } from '../context/ResumeContext'
import type { EducationEntry, ExperienceEntry, LanguageEntry } from '../types'

const editableClasses =
  'resize-none rounded bg-transparent px-1 py-0.5 leading-relaxed outline-none focus:bg-indigo-50 focus:ring-1 focus:ring-indigo-200'

// Sizes short inline inputs (name, dates, level, ...) to their content so
// they don't stretch to fill the flex row and force sibling fields to wrap.
function sizeFor(text: string, min = 4): number {
  return Math.max(min, text.length + 1)
}

interface AutoTextareaProps {
  className: string
  value: string
  onChange: (e: ChangeEvent<HTMLTextAreaElement>) => void
}

// Grows to fit its content regardless of viewport width, instead of relying
// on a fixed rows count that breaks once the container is narrower/wider.
function AutoTextarea({ className, value, onChange }: AutoTextareaProps) {
  const ref = useRef<HTMLTextAreaElement>(null)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = `${el.scrollHeight}px`
  }, [value])

  return <textarea ref={ref} rows={1} className={className} value={value} onChange={onChange} />
}

const ResumeDocument = forwardRef<HTMLDivElement>((_props, ref) => {
  const { resume, updateResume } = useResume()
  const { personal, summary, experience, education, skills, languages } = resume

  const updateExperience = (id: string, patch: Partial<ExperienceEntry>) => {
    updateResume({ experience: experience.map((e) => (e.id === id ? { ...e, ...patch } : e)) })
  }

  const updateEducation = (id: string, patch: Partial<EducationEntry>) => {
    updateResume({ education: education.map((e) => (e.id === id ? { ...e, ...patch } : e)) })
  }

  const updateLanguage = (id: string, patch: Partial<LanguageEntry>) => {
    updateResume({ languages: languages.map((l) => (l.id === id ? { ...l, ...patch } : l)) })
  }

  return (
    <div
      ref={ref}
      className="mx-auto w-full max-w-[800px] bg-white p-10 text-slate-800 shadow-sm"
      style={{ fontFamily: 'system-ui, "Segoe UI", Roboto, sans-serif' }}
    >
      {/* Header */}
      <div className="border-b border-slate-200 pb-5">
        <div className="flex flex-wrap items-baseline gap-2">
          <input
            className={`${editableClasses} w-auto flex-1 text-2xl font-bold text-slate-900`}
            value={personal.firstName}
            onChange={(e) => updateResume({ personal: { ...personal, firstName: e.target.value } })}
          />
          <input
            className={`${editableClasses} w-auto flex-1 text-2xl font-bold text-slate-900`}
            value={personal.lastName}
            onChange={(e) => updateResume({ personal: { ...personal, lastName: e.target.value } })}
          />
        </div>
        <input
          className={`${editableClasses} mt-1 w-full text-base font-medium text-indigo-600`}
          value={personal.desiredPosition}
          onChange={(e) => updateResume({ personal: { ...personal, desiredPosition: e.target.value } })}
        />
        <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500">
          <input
            className={editableClasses}
            size={sizeFor(personal.email, 10)}
            value={personal.email}
            onChange={(e) => updateResume({ personal: { ...personal, email: e.target.value } })}
          />
          <input
            className={editableClasses}
            size={sizeFor(personal.phone, 6)}
            value={personal.phone}
            onChange={(e) => updateResume({ personal: { ...personal, phone: e.target.value } })}
          />
          <input
            className={editableClasses}
            size={sizeFor(personal.city, 4)}
            value={personal.city}
            onChange={(e) => updateResume({ personal: { ...personal, city: e.target.value } })}
          />
        </div>
      </div>

      {/* Summary */}
      {summary && (
        <section className="mt-5">
          <h2 className="text-xs font-bold uppercase tracking-wide text-indigo-600">Summary</h2>
          <AutoTextarea
            className={`${editableClasses} mt-1.5 w-full text-sm text-slate-700`}
            value={summary}
            onChange={(e) => updateResume({ summary: e.target.value })}
          />
        </section>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <section className="mt-5">
          <h2 className="text-xs font-bold uppercase tracking-wide text-indigo-600">Experience</h2>
          <div className="mt-2 space-y-4">
            {experience.map((entry) => (
              <div key={entry.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="flex flex-wrap items-baseline gap-1.5">
                    <input
                      className={`${editableClasses} font-semibold text-slate-900`}
                      size={sizeFor(entry.position)}
                      value={entry.position}
                      onChange={(e) => updateExperience(entry.id, { position: e.target.value })}
                    />
                    <span className="text-slate-400">·</span>
                    <input
                      className={`${editableClasses} text-slate-600`}
                      size={sizeFor(entry.company)}
                      value={entry.company}
                      onChange={(e) => updateExperience(entry.id, { company: e.target.value })}
                    />
                  </div>
                  <div className="flex items-baseline gap-1 text-xs text-slate-500">
                    <input
                      className={`${editableClasses} text-right`}
                      size={sizeFor(entry.startDate, 5)}
                      value={entry.startDate}
                      onChange={(e) => updateExperience(entry.id, { startDate: e.target.value })}
                    />
                    <span>–</span>
                    <input
                      className={editableClasses}
                      size={sizeFor(entry.current ? 'наст. время' : entry.endDate, 5)}
                      value={entry.current ? 'наст. время' : entry.endDate}
                      onChange={(e) => updateExperience(entry.id, { endDate: e.target.value })}
                    />
                  </div>
                </div>
                {entry.duties && (
                  <AutoTextarea
                    className={`${editableClasses} mt-1 w-full text-sm text-slate-700`}
                    value={entry.duties}
                    onChange={(e) => updateExperience(entry.id, { duties: e.target.value })}
                  />
                )}
                {entry.achievements && (
                  <AutoTextarea
                    className={`${editableClasses} w-full text-sm text-slate-700`}
                    value={entry.achievements}
                    onChange={(e) => updateExperience(entry.id, { achievements: e.target.value })}
                  />
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education */}
      {education.length > 0 && (
        <section className="mt-5">
          <h2 className="text-xs font-bold uppercase tracking-wide text-indigo-600">Education</h2>
          <div className="mt-2 space-y-2">
            {education.map((entry) => (
              <div key={entry.id} className="flex flex-wrap items-baseline justify-between gap-2">
                <div className="flex flex-wrap items-baseline gap-1.5">
                  <input
                    className={`${editableClasses} font-semibold text-slate-900`}
                    size={sizeFor(entry.institution)}
                    value={entry.institution}
                    onChange={(e) => updateEducation(entry.id, { institution: e.target.value })}
                  />
                  <span className="text-slate-400">·</span>
                  <input
                    className={`${editableClasses} text-slate-600`}
                    size={sizeFor(entry.specialty)}
                    value={entry.specialty}
                    onChange={(e) => updateEducation(entry.id, { specialty: e.target.value })}
                  />
                </div>
                <input
                  className={`${editableClasses} text-right text-xs text-slate-500`}
                  size={sizeFor(entry.period, 8)}
                  value={entry.period}
                  onChange={(e) => updateEducation(entry.id, { period: e.target.value })}
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Skills */}
      {skills && (
        <section className="mt-5">
          <h2 className="text-xs font-bold uppercase tracking-wide text-indigo-600">Skills</h2>
          <AutoTextarea
            className={`${editableClasses} mt-1.5 w-full text-sm text-slate-700`}
            value={skills}
            onChange={(e) => updateResume({ skills: e.target.value })}
          />
        </section>
      )}

      {/* Languages */}
      {languages.length > 0 && (
        <section className="mt-5">
          <h2 className="text-xs font-bold uppercase tracking-wide text-indigo-600">Languages</h2>
          <div className="mt-2 flex flex-wrap gap-x-6 gap-y-1 text-sm text-slate-700">
            {languages.map((lang) => (
              <div key={lang.id} className="flex items-baseline gap-1">
                <input
                  className={`${editableClasses} font-medium`}
                  size={sizeFor(lang.language, 6)}
                  value={lang.language}
                  onChange={(e) => updateLanguage(lang.id, { language: e.target.value })}
                />
                <span className="text-slate-400">—</span>
                <input
                  className={editableClasses}
                  size={sizeFor(lang.level, 3)}
                  value={lang.level}
                  onChange={(e) => updateLanguage(lang.id, { level: e.target.value })}
                />
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  )
})

ResumeDocument.displayName = 'ResumeDocument'

export default ResumeDocument
