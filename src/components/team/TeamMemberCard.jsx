import { initials } from '../../lib/format'

function ProfileLink({ href, label, name }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="link-underline text-sm font-semibold text-navy">
      {label}
      <span className="sr-only">: {name} (opens in a new tab)</span>
    </a>
  )
}

/** Profile card for an appointed team member. */
export default function TeamMemberCard({ member }) {
  return (
    <article className="card flex h-full flex-col overflow-hidden">
      <div className="aspect-[4/3] bg-grey-100">
        {member.photo ? (
          <img
            src={member.photo}
            alt={`Portrait of ${member.name}`}
            loading="lazy"
            decoding="async"
            width="480"
            height="360"
            className="size-full object-cover"
          />
        ) : (
          <div className="surface-dark flex size-full items-center justify-center bg-navy text-4xl font-bold text-offwhite" aria-hidden="true">
            {initials(member.name)}
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-semibold tracking-wide text-muted uppercase">{member.position}</p>
        <h3 className="mt-2 text-xl font-bold tracking-tight">{member.name}</h3>
        {member.bio && <p className="mt-3 leading-relaxed text-muted">{member.bio}</p>}
        {member.background && (
          <p className="mt-3 border-t border-grey-100 pt-3 text-sm leading-relaxed text-charcoal">
            <span className="font-semibold">Background: </span>
            {member.background}
          </p>
        )}
        {(member.linkedin || member.github) && (
          <div className="mt-auto flex gap-5 pt-5">
            {member.linkedin && <ProfileLink href={member.linkedin} label="LinkedIn" name={member.name} />}
            {member.github && <ProfileLink href={member.github} label="GitHub" name={member.name} />}
          </div>
        )}
      </div>
    </article>
  )
}
