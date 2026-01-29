import type { InputHTMLAttributes } from 'react'

interface TextInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  helper?: string
}

export const TextInput = ({ label, helper, className = '', ...props }: TextInputProps) => (
  <label className="field">
    {label && <span className="field-label">{label}</span>}
    <input className={`input ${className}`} {...props} />
    {helper && <span className="field-helper">{helper}</span>}
  </label>
)
