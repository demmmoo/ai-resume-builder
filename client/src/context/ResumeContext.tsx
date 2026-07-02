import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'
import { emptyResume, type ResumeData } from '../types'

interface ResumeContextValue {
  resume: ResumeData
  setResume: (data: ResumeData) => void
  updateResume: (patch: Partial<ResumeData>) => void
}

const ResumeContext = createContext<ResumeContextValue | null>(null)

export function ResumeProvider({ children }: { children: ReactNode }) {
  const [resume, setResume] = useState<ResumeData>(emptyResume)

  const value = useMemo<ResumeContextValue>(
    () => ({
      resume,
      setResume,
      updateResume: (patch) => setResume((prev) => ({ ...prev, ...patch })),
    }),
    [resume],
  )

  return <ResumeContext.Provider value={value}>{children}</ResumeContext.Provider>
}

export function useResume() {
  const ctx = useContext(ResumeContext)
  if (!ctx) throw new Error('useResume must be used within a ResumeProvider')
  return ctx
}
