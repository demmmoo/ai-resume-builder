interface StepShellProps {
  step: number
  totalSteps: number
  title: string
  subtitle?: string
  children: React.ReactNode
}

const STEP_LABELS = ['Личные данные', 'Опыт работы', 'Образование', 'Навыки и языки']

export default function StepShell({ step, totalSteps, title, subtitle, children }: StepShellProps) {
  return (
    <div className="mx-auto max-w-2xl px-6 py-10">
      <div className="mb-8">
        <div className="flex items-center justify-between text-xs font-medium text-slate-500">
          <span>
            Шаг {step} из {totalSteps}
          </span>
          <span>{STEP_LABELS[step - 1]}</span>
        </div>
        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-indigo-600 transition-all"
            style={{ width: `${(step / totalSteps) * 100}%` }}
          />
        </div>
      </div>

      <h1 className="text-2xl font-bold text-slate-900">{title}</h1>
      {subtitle && <p className="mt-1.5 text-sm text-slate-500">{subtitle}</p>}

      <div className="mt-8">{children}</div>
    </div>
  )
}
