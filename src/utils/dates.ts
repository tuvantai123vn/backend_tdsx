import dayjs from 'dayjs'

export function isSunday(dateStr?: string) {
  if(!dateStr) return false
  const d = dayjs(dateStr)
  return d.day() === 0
}

export function isToday(dateStr?: string) {
  if(!dateStr) return false
  const d = dayjs(dateStr).startOf('day')
  return d.isSame(dayjs().startOf('day'))
}
