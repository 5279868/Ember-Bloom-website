const names = { V: 'Vegan', GF: 'Gluten-free' }

export default function DietTags({ tags }) {
  return tags.map((t) => (
    <abbr key={t} title={names[t]} className="rounded border border-amber-brand/40 px-1 text-[0.8125rem] leading-[1.35] font-semibold text-amber-brand no-underline">{t}</abbr>
  ))
}
