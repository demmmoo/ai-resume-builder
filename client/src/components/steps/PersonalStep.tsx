import { useResume } from '../../context/ResumeContext'
import { TextArea, TextInput } from '../FormField'

export default function PersonalStep() {
  const { resume, updateResume } = useResume()
  const { personal } = resume

  const setField = (field: keyof typeof personal, value: string) => {
    updateResume({ personal: { ...personal, [field]: value } })
  }

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <TextInput
          label="Имя"
          required
          value={personal.firstName}
          onChange={(e) => setField('firstName', e.target.value)}
          placeholder="Айгерим"
        />
        <TextInput
          label="Фамилия"
          required
          value={personal.lastName}
          onChange={(e) => setField('lastName', e.target.value)}
          placeholder="Жаксыгорина"
        />
        <TextInput
          label="Email"
          type="email"
          required
          value={personal.email}
          onChange={(e) => setField('email', e.target.value)}
          placeholder="you@example.com"
        />
        <TextInput
          label="Телефон"
          value={personal.phone}
          onChange={(e) => setField('phone', e.target.value)}
          placeholder="+7 700 000 00 00"
        />
        <TextInput
          label="Город"
          value={personal.city}
          onChange={(e) => setField('city', e.target.value)}
          placeholder="Алматы"
        />
        <TextInput
          label="Желаемая должность"
          required
          value={personal.desiredPosition}
          onChange={(e) => setField('desiredPosition', e.target.value)}
          placeholder="Frontend-разработчик"
        />
      </div>

      <TextArea
        label="О себе (Summary)"
        hint="Необязательно — если оставить пустым, AI сгенерирует Summary на основе остальных данных."
        rows={4}
        value={resume.summary}
        onChange={(e) => updateResume({ summary: e.target.value })}
        placeholder="Кратко расскажите о себе и своих карьерных целях"
      />
    </div>
  )
}
