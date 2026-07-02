import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import html2canvas from 'html2canvas-pro'
import jsPDF from 'jspdf'
import { useResume } from '../context/ResumeContext'
import ResumeDocument from '../components/ResumeDocument'

export default function Preview() {
  const { resume } = useResume()
  const navigate = useNavigate()
  const documentRef = useRef<HTMLDivElement>(null)
  const [isExporting, setIsExporting] = useState(false)
  const [exportError, setExportError] = useState(false)

  const hasAnyData = resume.personal.firstName || resume.personal.lastName

  if (!hasAnyData) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 text-center">
        <p className="text-slate-600">Резюме ещё не создано.</p>
        <button
          type="button"
          onClick={() => navigate('/create')}
          className="rounded-lg bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          Создать резюме
        </button>
      </div>
    )
  }

  const handleDownloadPdf = async () => {
    if (!documentRef.current) return
    setIsExporting(true)
    setExportError(false)
    try {
      const canvas = await html2canvas(documentRef.current, { scale: 2, backgroundColor: '#ffffff' })
      const imgData = canvas.toDataURL('image/png')

      const pdf = new jsPDF({ orientation: 'portrait', unit: 'pt', format: 'a4' })
      const pageWidth = pdf.internal.pageSize.getWidth()
      const pageHeight = pdf.internal.pageSize.getHeight()
      const imgWidth = pageWidth
      const imgHeight = (canvas.height * imgWidth) / canvas.width

      let heightLeft = imgHeight
      let position = 0

      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight)
      heightLeft -= pageHeight

      while (heightLeft > 0) {
        position = heightLeft - imgHeight
        pdf.addPage()
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight)
        heightLeft -= pageHeight
      }

      const fileName = `${resume.personal.firstName}_${resume.personal.lastName}_resume.pdf`.trim()
      pdf.save(fileName || 'resume.pdf')
    } catch (error) {
      console.error('PDF export failed:', error)
      setExportError(true)
    } finally {
      setIsExporting(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-100 pb-20">
      <div className="no-print sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white/90 px-6 py-4 backdrop-blur">
        <button
          type="button"
          onClick={() => navigate('/create')}
          className="text-sm font-medium text-slate-500 hover:text-slate-700"
        >
          ← Редактировать данные
        </button>
        <button
          type="button"
          onClick={handleDownloadPdf}
          disabled={isExporting}
          className="rounded-lg bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-100 transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          {isExporting ? 'Формируем PDF…' : 'Скачать PDF'}
        </button>
      </div>

      <p className="no-print mx-auto mt-4 max-w-[800px] px-6 text-center text-xs text-slate-400">
        Резюме можно редактировать прямо здесь — просто кликните на нужный текст.
      </p>

      {exportError && (
        <p className="no-print mx-auto mt-2 max-w-[800px] px-6 text-center text-xs text-rose-500">
          Не удалось сформировать PDF. Попробуйте ещё раз — если ошибка повторится, попробуйте
          обновить страницу.
        </p>
      )}

      <div className="mt-6 px-4">
        <ResumeDocument ref={documentRef} />
      </div>
    </div>
  )
}
