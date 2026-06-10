import { db } from './index'
import type { ClassType } from './schema'

export async function fetchAllClassTypes(): Promise<ClassType[]> {
  return db.classTypes.orderBy('sortOrder').toArray()
}

export async function addClassType(type: ClassType): Promise<void> {
  await db.classTypes.add(type)
}

export async function updateClassType(id: string, updates: Partial<ClassType>): Promise<void> {
  await db.classTypes.update(id, updates)
}

export async function deleteClassType(id: string): Promise<void> {
  await db.classTypes.delete(id)
}
