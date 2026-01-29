export const padNumber = (value: number) => value.toString().padStart(2, '0')

export const toISODate = (date: Date) => {
  const year = date.getFullYear()
  const month = padNumber(date.getMonth() + 1)
  const day = padNumber(date.getDate())
  return `${year}-${month}-${day}`
}

export const formatLongDate = (date: Date) =>
  date.toLocaleDateString(undefined, {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })

export const formatShortDate = (date: Date) =>
  date.toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
  })

export const parseISODate = (value: string) => {
  const [year, month, day] = value.split('-').map(Number)
  return new Date(year, month - 1, day)
}

export const getMonthMatrix = (year: number, month: number) => {
  const firstDayOfMonth = new Date(year, month, 1)
  const startDay = firstDayOfMonth.getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()

  const weeks: (Date | null)[][] = []
  let currentDay = 1

  for (let week = 0; week < 6; week += 1) {
    const weekDays: (Date | null)[] = []
    for (let dayIndex = 0; dayIndex < 7; dayIndex += 1) {
      if ((week === 0 && dayIndex < startDay) || currentDay > daysInMonth) {
        weekDays.push(null)
      } else {
        weekDays.push(new Date(year, month, currentDay))
        currentDay += 1
      }
    }
    weeks.push(weekDays)
    if (currentDay > daysInMonth) {
      break
    }
  }

  return weeks
}

export const startOfWeek = (date: Date) => {
  const start = new Date(date)
  start.setDate(date.getDate() - date.getDay())
  start.setHours(0, 0, 0, 0)
  return start
}

export const endOfWeek = (date: Date) => {
  const end = startOfWeek(date)
  end.setDate(end.getDate() + 6)
  end.setHours(23, 59, 59, 999)
  return end
}

export const startOfMonth = (date: Date) => new Date(date.getFullYear(), date.getMonth(), 1)

export const endOfMonth = (date: Date) => new Date(date.getFullYear(), date.getMonth() + 1, 0)

export const startOfYear = (date: Date) => new Date(date.getFullYear(), 0, 1)

export const endOfYear = (date: Date) => new Date(date.getFullYear(), 11, 31)
