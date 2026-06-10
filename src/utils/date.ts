import dayjs from 'dayjs'
import isoWeek from 'dayjs/plugin/isoWeek'
import 'dayjs/locale/zh-cn'

dayjs.extend(isoWeek)
dayjs.locale('zh-cn')

export function getMonthGrid(yearMonth: string): (string | null)[][] {
  const start = dayjs(yearMonth).startOf('month')
  const end = dayjs(yearMonth).endOf('month')
  const startDay = start.isoWeekday() // 1=Mon, 7=Sun

  const weeks: (string | null)[][] = []
  let currentWeek: (string | null)[] = []

  // Fill in previous month days
  for (let i = 1; i < startDay; i++) {
    currentWeek.push(null)
  }

  // Fill in current month days
  const cursor = start
  for (let d = 1; d <= end.date(); d++) {
    currentWeek.push(cursor.format('YYYY-MM-DD'))
    if (currentWeek.length === 7) {
      weeks.push(currentWeek)
      currentWeek = []
    }
    cursor.add(1, 'day')
  }

  // Fill remaining with null
  if (currentWeek.length > 0) {
    while (currentWeek.length < 7) {
      currentWeek.push(null)
    }
    weeks.push(currentWeek)
  }

  // Ensure 6 rows
  while (weeks.length < 6) {
    weeks.push(Array(7).fill(null))
  }

  return weeks
}

export function getWeekDates(dateInWeek: string): string[] {
  const d = dayjs(dateInWeek)
  const start = d.startOf('isoWeek')
  const dates: string[] = []
  for (let i = 0; i < 7; i++) {
    dates.push(start.add(i, 'day').format('YYYY-MM-DD'))
  }
  return dates
}

export function getWeeksOfMonth(yearMonth: string): { label: string; dates: string[] }[] {
  const start = dayjs(yearMonth).startOf('month')
  const end = dayjs(yearMonth).endOf('month')
  const weeks: { label: string; dates: string[] }[] = []

  let cursor = start.startOf('isoWeek')
  let weekNum = 1

  while (cursor.isBefore(end) || cursor.isSame(end, 'day')) {
    const weekDates: string[] = []
    for (let i = 0; i < 7; i++) {
      weekDates.push(cursor.format('YYYY-MM-DD'))
      cursor = cursor.add(1, 'day')
    }

    const firstDate = dayjs(weekDates[0]).format('M/D')
    const lastDate = dayjs(weekDates[6]).format('M/D')

    weeks.push({
      label: `第 ${weekNum} 周 · ${firstDate} — ${lastDate}`,
      dates: weekDates,
    })
    weekNum++
  }

  return weeks
}

export { dayjs }
