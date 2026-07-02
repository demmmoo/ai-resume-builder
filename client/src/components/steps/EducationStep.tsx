import { useResume } from '../../context/ResumeContext'
import { makeId, type EducationEntry } from '../../types'
import { TextInput } from '../FormField'

const blankEntry = (): EducationEntry => ({
  id: makeId(),
  institution: '',
  specialty: '',
  period: '',
})

export default function EducationStep() {
  const { resume, updateResume } = useResume()

  const updateEntry = (id: string, patch: Partial<EducationEntry>) => {
    updateResume({
      education: resume.education.map((e) => (e.id === id ? { ...e, ...patch } : e)),
    })
  }

  const addEntry = () => {
    updateResume({ education: [...resume.education, blankEntry()] })
  }

  const removeEntry = (id: string) => {
    updateResume({ education: resume.education.filter((e) => e.id !== id) })
  }

  return (
    <div className="space-y-6">
      {resume.education.length === 0 && (
        <p className="rounded-lg border border-dashed border-slate-300 px-4 py-6 text-center text-sm text-slate-500">
          Пока нет добавленного образования.
        </p>
      )}

      {resume.education.map((entry, index) => (
        <div key={entry.id} className="rounded-2xl border border-slate-200 p-5">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-slate-700">Образование {index + 1}</h3>
            <button
              type="button"
              onClick={() => removeEntry(entry.id)}
              className="text-xs font-medium text-rose-500 hover:text-rose-600"
            >
              Удалить
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <TextInput
              label="Учебное заведение"
              value={entry.institution}
              onChange={(e) => updateEntry(entry.id, { institution: e.target.value })}
              placeholder="КБТУ"
            />
            <TextInput
              label="Специальность"
              value={entry.specialty}
              onChange={(e) => updateEntry(entry.id, { specialty: e.target.value })}
              placeholder="Информационные системы"
            />
            <TextInput
              label="Период обучения"
              value={entry.period}
              onChange={(e) => updateEntry(entry.id, { period: e.target.value })}
              placeholder="2020 – 2024"
            />
          </div>
        </div>
      ))}

      <button
        type="button"
        onClick={addEntry}
        className="w-full rounded-lg border border-dashed border-indigo-300 py-3 text-sm font-medium text-indigo-600 hover:bg-indigo-50"
      >
        + Добавить образование
      </button>
    </div>
  )
}
