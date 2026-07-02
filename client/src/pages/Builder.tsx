import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useResume } from '../context/ResumeContext'
import { enhanceResume } from '../lib/aiEnhancer'
import StepShell from '../components/StepShell'
import PersonalStep from '../components/steps/PersonalStep'
import ExperienceStep from '../components/steps/ExperienceStep'
import EducationStep from '../components/steps/EducationStep'
import SkillsLanguagesStep from '../components/steps/SkillsLanguagesStep'

const TOTAL_STEPS = 4

const STEP_CONTENT = [
  {
    title: 'Расскажите о себе',
    subtitle: 'Эта информация появится в шапке резюме',
    Component: PersonalStep,
  },
  {
    title: 'Опыт работы',
    subtitle: 'Добавьте места работы — AI улучшит формулировки',
    Component: ExperienceStep,
  },
  {
    title: 'Образование',
    subtitle: 'Укажите учебные заведения',
    Component: EducationStep,
  },
  {
    title: 'Навыки и языки',
    subtitle: 'Последний шаг перед генерацией резюме',
    Component: SkillsLanguagesStep,
  },
]

export default function Builder() {
  const [step, setStep] = useState(1)
  const [isGenerating, setIsGenerating] = useState(false)
  const { resume, setResume } = useResume()
  const navigate = useNavigate()

  const { personal } = resume
  const isPersonalValid =
    personal.firstName.trim() &&
    personal.lastName.trim() &&
    personal.email.trim() &&
    personal.desiredPosition.trim()

  const canGoNext = step !== 1 || Boolean(isPersonalValid)

  const { title, subtitle, Component } = STEP_CONTENT[step - 1]

  const handleNext = async () => {
    if (step < TOTAL_STEPS) {
      setStep(step + 1)
      return
    }

    setIsGenerating(true)
    const enhanced = await enhanceResume(resume)
    setResume(enhanced)
    setIsGenerating(false)
    navigate('/preview')
  }

  if (isGenerating) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-white text-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-indigo-200 border-t-indigo-600" />
        <p className="text-sm font-medium text-slate-600">AI анализирует ваши данные и готовит резюме…</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <StepShell step={step} totalSteps={TOTAL_STEPS} title={title} subtitle={subtitle}>
        <Component />

        <div className="mt-10 flex items-center justify-between">
          <button
            type="button"
            onClick={() => (step === 1 ? navigate('/') : setStep(step - 1))}
            className="rounded-lg px-4 py-2.5 text-sm font-medium text-slate-500 hover:text-slate-700"
          >
            Назад
          </button>
          <button
            type="button"
            disabled={!canGoNext}
            onClick={handleNext}
            className="rounded-lg bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-100 transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:shadow-none"
          >
            {step < TOTAL_STEPS ? 'Далее' : 'Generate'}
          </button>
        </div>
      </StepShell>
    </div>
  )
}
