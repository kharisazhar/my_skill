import { useId } from 'react'

// Labeled input field. Forwards native input props (value, onChange, type, ...).
export default function Input({
  label,
  hint,
  id,
  className = '',
  ...rest
}) {
  const autoId = useId()
  const inputId = id || autoId

  return (
    <div className="field">
      {label && (
        <label className="field__label" htmlFor={inputId}>
          {label}
        </label>
      )}
      <input id={inputId} className={`field__control ${className}`} {...rest} />
      {hint && <span className="field__hint">{hint}</span>}
    </div>
  )
}
