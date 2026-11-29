export default function TextField({ label, ...props }) {
  return (
    <label className="block space-y-2 text-sm font-medium text-ink">
      {label}
      <input className="min-h-12 w-full rounded-xl border border-line bg-white px-4 outline-none focus:border-navy focus:ring-2 focus:ring-navy/10" {...props} />
    </label>
  )
}
