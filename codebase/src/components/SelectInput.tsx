import type { SelectHTMLAttributes } from 'react'

interface SelectInputProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string
}

export const SelectInput = ({ label, className = '', children, ...props }: SelectInputProps) => (
  <label className="field">
    {label && <span className="field-label">{label}</span>}
    <select className={`select ${className}`} {...props}>
      {children}
    </select>
  </label>
)
