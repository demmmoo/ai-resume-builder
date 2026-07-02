import { useNavigate } from 'react-router-dom'

const BENEFITS = [
  {
    icon: '⚡',
    title: 'Быстро',
    text: 'Готовое резюме за 5–10 минут вместо нескольких часов редактирования.',
  },
  {
    icon: '✍️',
    title: 'Профессиональные формулировки',
    text: 'AI улучшает описание опыта и пишет убедительный Summary.',
  },
  {
    icon: '✅',
    title: 'Без выдумок',
    text: 'Мы сохраняем факты, которые вы указали — никаких вымышленных достижений.',
  },
  {
    icon: '📄',
    title: 'Экспорт в PDF',
    text: 'Скачайте готовое резюме одним кликом и отправьте работодателю.',
  },
]

export default function Home() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 via-white to-white">
      <header className="mx-auto flex max-w-5xl items-center justify-between px-6 py-6">
        <span className="text-lg font-semibold text-indigo-700">AI Resume Builder</span>
      </header>

      <main className="mx-auto max-w-5xl px-6 pb-20 pt-10 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
          Создайте профессиональное резюме за 5&nbsp;минут с&nbsp;помощью AI
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-600">
          AI Resume Builder помогает быстро создавать профессиональные резюме на основе вашего
          опыта, образования и навыков — с современными формулировками и грамотным оформлением.
        </p>

        <button
          type="button"
          onClick={() => navigate('/create')}
          className="mt-8 inline-flex items-center justify-center rounded-xl bg-indigo-600 px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-indigo-200 transition hover:bg-indigo-700 active:scale-[0.98]"
        >
          Создать резюме
        </button>

        <div className="mt-16 grid grid-cols-1 gap-5 text-left sm:grid-cols-2">
          {BENEFITS.map((b) => (
            <div
              key={b.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="text-3xl">{b.icon}</div>
              <h2 className="mt-3 text-lg font-semibold text-slate-900">{b.title}</h2>
              <p className="mt-1 text-sm text-slate-600">{b.text}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}
