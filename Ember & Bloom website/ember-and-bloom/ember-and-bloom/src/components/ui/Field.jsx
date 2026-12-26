import { useId } from 'react'

/** Labelled input, select or textarea with an inline error. */
export default function Field({ label, error, as: Tag = 'input', hideLabel = false, className = '', children, ...props }) {
  const id = useId()
  return (
    <div className={className}>
      <label htmlFor={id} className={hideLabel ? 'sr-only' : 'mb-1.5 block text-[0.95rem] font-medium'}>{label}</label>
      <Tag
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-e` : undefined}
        className={`w-full rounded-lg border bg-white px-3.5 text-base transition placeholder:text-bark/70 focus:border-amber-brand ${Tag === 'textarea' ? 'min-h-28 py-3' : 'h-12'} ${error ? 'border-red-700' : 'border-[#b9aa9c]'}`}
        {...props}
      >
        {children}
      </Tag>
      {error && <p id={`${id}-e`} role="alert" className="mt-1.5 text-sm font-medium text-red-800">{error}</p>}
    </div>
  )
}
