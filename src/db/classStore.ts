import { db } from './index'
import type { ClassRecord } from './schema'

export async function fetchClassesByMonth(yearMonth: string): Promise<ClassRecord[]> {
  const prefix = yearMonth // "YYYY-MM"
  return db.classes
    .where('date')
    .startsWith(prefix)
    .toArray()
}

export async function fetchClassesByDate(date: string): Promise<ClassRecord[]> {
  return db.classes.where('date').equals(date).toArray()
}

export async function addClass(record: ClassRecord): Promise<void> {
  await db.classes.add(record)
}

export async function updateClass(id: string, updates: Partial<ClassRecord>): Promise<void> {
  await db.classes.update(id, { ...updates, updatedAt: new Date().toISOString() })
}

export async function deleteClass(id: string): Promise<void> {
  await db.classes.delete(id)
}

export async function copyWeekClasses(
  sourceDates: string[],
  targetDates: string[],
): Promise<void> {
  const sourceClasses = await db.classes.where('date').anyOf(sourceDates).toArray()

  const newRecords: ClassRecord[] = targetDates.flatMap(targetDate => {
    return sourceClasses.map(cls => ({
      ...cls,
      id: crypto.randomUUID(),
      date: targetDate,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }))
  })

  await db.classes.bulkAdd(newRecords)
}
