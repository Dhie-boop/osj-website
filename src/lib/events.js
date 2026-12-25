const todayIso = () => new Date().toISOString().slice(0, 10)

/** Only events dated today or later, soonest first. */
export function upcomingEvents(list, today = todayIso()) {
  return list.filter((event) => event.date >= today).sort((a, b) => a.date.localeCompare(b.date))
}
