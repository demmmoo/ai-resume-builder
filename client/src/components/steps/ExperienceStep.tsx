import { useResume } from '../../context/ResumeContext'
import { makeId, type ExperienceEntry } from '../../types'
import { TextArea, TextInput } from '../FormField'

const blankEntry = (): ExperienceEntry => ({
  id: makeId(),
  company: '',
  position: '',
  startDate: '',
  endDate: '',
  current: false,
  duties: '',
  achievements: '',
})

export default function ExperienceStep() {
  const { resume, updateResume } = useResume()

  const updateEntry = (id: string, patch: Partial<ExperienceEntry>) => {
    updateResume({
      experience: resume.experience.map((e) => (e.id === id ? { ...e, ...patch } : e)),
    })
  }

  const addEntry = () => {
    updateResume({ experience: [...resume.experience, blankEntry()] })
  }

  const removeEntry = (id: string) => {
    updateResume({ experience: resume.experience.filter((e) => e.id !== id) })
  }

  return (
    <div className="space-y-6">
      {resume.experience.length === 0 && (
        <p className="rounded-lg border border-dashed border-slate-300 px-4 py-6 text-center text-sm text-slate-500">
          Пока нет добавленных мест работы. Это необязательный раздел — можно пропустить.
        </p>
      )}

      {resume.experience.map((entry, index) => (
        <div key={entry.id} className="rounded-2xl border border-slate-200 p-5">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-slate-700">Место работы {index + 1}</h3>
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
              label="Компания"
              value={entry.company}
              onChange={(e) => updateEntry(entry.id, { company: e.target.value })}
              placeholder="ТОО «Компания»"
            />
            <TextInput
              label="Должность"
              value={entry.position}
              onChange={(e) => updateEntry(entry.id, { position: e.target.value })}
              placeholder="Junior разработчик"
            />
            <TextInput
              label="Дата начала"
              value={entry.startDate}
              onChange={(e) => updateEntry(entry.id, { startDate: e.target.value })}
              placeholder="09.2022"
            />
            <div>
              <TextInput
                label="Дата окончания"
                value={entry.current ? '' : entry.endDate}
                disabled={entry.current}
                onChange={(e) => updateEntry(entry.id, { endDate: e.target.value })}
                placeholder="06.2024"
              />
              <label className="mt-2 flex items-center gap-2 text-xs text-slate-500">
                <input
                  type="checkbox"
                  checked={entry.current}
                  onChange={(e) => updateEntry(entry.id, { current: e.target.checked })}
                />
                По настоящее время
              </label>
            </div>
          </div>

          <div className="mt-4 space-y-4">
            <TextArea
              label="Обязанности"
              rows={3}
              value={entry.duties}
              onChange={(e) => updateEntry(entry.id, { duties: e.target.value })}
              placeholder="Каждую обязанность — с новой строки"
            />
            <TextArea
              label="Достижения"
              rows={3}
              value={entry.achievements}
              onChange={(e) => updateEntry(entry.id, { achievements: e.target.value })}
              placeholder="Например: сократил время загрузки страницы на 30%"
            />
          </div>
        </div>
      ))}

      <button
        type="button"
        onClick={addEntry}
        className="w-full rounded-lg border border-dashed border-indigo-300 py-3 text-sm font-medium text-indigo-600 hover:bg-indigo-50"
      >
        + Добавить место работы
      </button>
    </div>
  )
}
