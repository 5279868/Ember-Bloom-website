const styles = {
  primary: 'bg-amber-brand text-cream hover:bg-amber-deep',
  outlineLight: 'border-2 border-cream text-cream hover:bg-cream hover:text-roast',
  outline: 'border border-amber-brand text-amber-brand hover:bg-amber-brand hover:text-cream',
}

export default function Button({ variant = 'primary', className = '', as: Tag = 'button', ...props }) {
  return (
    <Tag
      type={Tag === 'button' ? 'button' : undefined}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-[0.95rem] font-semibold whitespace-nowrap transition duration-200 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 ${styles[variant]} ${className}`}
      {...props}
    />
  )
}

/** Text link; the arrow slides forward on hover. */
export function TextLink({ children, icon: Icon, className = '', as: Tag = 'button', ...props }) {
  return (
    <Tag
      type={Tag === 'button' ? 'button' : undefined}
      className={`group inline-flex min-h-11 items-center gap-1.5 text-left font-semibold text-amber-brand ${className}`}
      {...props}
    >
      <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0_1.5px] bg-[position:0_100%] bg-no-repeat pb-0.5 transition-[background-size] duration-300 group-hover:bg-[length:100%_1.5px]">{children}</span>
      {Icon ? <Icon className="size-4 shrink-0" aria-hidden="true" /> : <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>}
    </Tag>
  )
}
