export default function CommunityActivityCard({ activity, index }) {
  return (
    <article className="card card-interactive flex h-full flex-col p-6">
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm font-semibold text-navy-300">{String(index + 1).padStart(2, '0')}</span>
        <span className="text-xs text-muted">{activity.format}</span>
      </div>
      <h3 className="mt-5 text-xl font-bold tracking-tight">{activity.name}</h3>
      <p className="mt-2 leading-relaxed text-muted">{activity.text}</p>
    </article>
  )
}
