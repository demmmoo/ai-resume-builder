# AI Resume Builder

Веб-приложение для быстрого создания резюме на основе PRD (`prd.docx`, `user flow.docx`).

## Стек

- React 19 + TypeScript + Vite
- Tailwind CSS 4
- react-router-dom (HashRouter)
- jsPDF + html2canvas — экспорт резюме в PDF

Бэкенда нет — всё работает в браузере. «AI»-улучшение текста (Summary, обязанности,
достижения) реализовано локальной эвристикой в [`client/src/lib/aiEnhancer.ts`](client/src/lib/aiEnhancer.ts):
исправляет грамматику, усиливает формулировки и генерирует Summary, если поле не
заполнено — без обращения к внешним API и без выдуманных фактов.

## Запуск

```bash
cd client
npm install
npm run dev
```

## Сборка

```bash
cd client
npm run build
```

## Структура

- `src/pages` — Home (лендинг), Builder (форма в 4 шага), Preview (просмотр + PDF)
- `src/components/steps` — шаги формы (личные данные, опыт, образование, навыки/языки)
- `src/components/ResumeDocument.tsx` — редактируемый превью резюме
- `src/lib/aiEnhancer.ts` — локальная эвристика «AI»-улучшения текста
- `src/context/ResumeContext.tsx` — состояние резюме (только в памяти, не сохраняется)

## Ограничения MVP

Как указано в PRD: без регистрации, без сохранения нескольких резюме, без ATS-анализа,
без сопроводительного письма, без интеграции с LinkedIn. Данные пользователя не
персистентны — обновление страницы очищает форму.
