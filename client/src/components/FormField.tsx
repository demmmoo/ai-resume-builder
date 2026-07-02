import type { InputHTMLAttributes, TextareaHTMLAttributes } from 'react'

interface FieldWrapperProps {
  label: string
  hint?: string
  required?: boolean
  children: React.ReactNode
}

type FieldLabelProps = Omit<FieldWrapperProps, 'children'>

function FieldWrapper({ label, hint, required, children }: FieldWrapperProps) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-slate-700">
        {label}
        {required && <span className="ml-0.5 text-rose-500">*</span>}
      </span>
      {children}
      {hint && <span className="mt-1 block text-xs text-slate-400">{hint}</span>}
    </label>
  )
}

const inputClasses =
  'mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100'

type TextInputProps = InputHTMLAttributes<HTMLInputElement> & FieldLabelProps

export function TextInput({ label, hint, required, ...rest }: TextInputProps) {
  return (
    <FieldWrapper label={label} hint={hint} required={required}>
      <input {...rest} required={required} className={inputClasses} />
    </FieldWrapper>
  )
}

type TextAreaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & FieldLabelProps

export function TextArea({ label, hint, required, ...rest }: TextAreaProps) {
  return (
    <FieldWrapper label={label} hint={hint} required={required}>
      <textarea {...rest} required={required} className={`${inputClasses} resize-y`} />
    </FieldWrapper>
  )
}
