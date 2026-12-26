export default function SectionHeading({ title, subtitle, children, center = false }) {
  return (
    <div className={`mb-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-4 md:mb-11 ${center ? 'md:justify-center md:text-center' : ''}`}>
      <div>
        <h2 className="text-[2.1rem] leading-[1.08] font-semibold sm:text-[2.75rem]">{title}</h2>
        <p className="mt-3 max-w-[66ch] text-[1.05rem] text-bark">{subtitle}</p>
      </div>
      {children}
    </div>
  )
}
