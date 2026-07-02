import { useResume } from '../../context/ResumeContext'
import { makeId, type LanguageEntry } from '../../types'
import { TextArea, TextInput } from '../FormField'

const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2', 'Родной']

const blankLanguage = (): LanguageEntry => ({ id: makeId(), language: '', level: 'B1' })

export default function SkillsLanguagesStep() {
  const { resume, updateResume } = useResume()

  const updateLanguage = (id: string, patch: Partial<LanguageEntry>) => {
    updateResume({
      languages: resume.languages.map((l) => (l.id === id ? { ...l, ...patch } : l)),
    })
  }

  const addLanguage = () => {
    updateResume({ languages: [...resume.languages, blankLanguage()] })
  }

  const removeLanguage = (id: string) => {
    updateResume({ languages: resume.languages.filter((l) => l.id !== id) })
  }

  return (
    <div className="space-y-8">
      <TextArea
        label="Навыки"
        hint="Перечислите навыки через запятую или с новой строки"
        rows={4}
        value={resume.skills}
        onChange={(e) => updateResume({ skills: e.target.value })}
        placeholder="React, TypeScript, работа в команде, тайм-менеджмент"
      />

      <div>
        <h3 className="text-sm font-medium text-slate-700">Языки</h3>

        <div className="mt-3 space-y-3">
          {resume.languages.map((lang) => (
            <div key={lang.id} className="flex items-center gap-3">
              <div className="flex-1">
                <TextInput
                  label=""
                  value={lang.language}
                  onChange={(e) => updateLanguage(lang.id, { language: e.target.value })}
                  placeholder="Английский"
                />
              </div>
              <select
                value={lang.level}
                onChange={(e) => updateLanguage(lang.id, { level: e.target.value })}
                className="mt-1.5 rounded-lg border border-slate-300 px-3 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
              >
                {LEVELS.map((level) => (
                  <option key={level} value={level}>
                    {level}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => removeLanguage(lang.id)}
                className="mt-1.5 text-xs font-medium text-rose-500 hover:text-rose-600"
              >
                Удалить
              </button>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={addLanguage}
          className="mt-3 w-full rounded-lg border border-dashed border-indigo-300 py-2.5 text-sm font-medium text-indigo-600 hover:bg-indigo-50"
        >
          + Добавить язык
        </button>
      </div>
    </div>
  )
}
