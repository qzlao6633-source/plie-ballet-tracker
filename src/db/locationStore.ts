import { db } from './index'
import type { Location } from './schema'

export async function fetchAllLocations(): Promise<Location[]> {
  return db.locations.toArray()
}

export async function addLocation(loc: Location): Promise<void> {
  await db.locations.add(loc)
}

export async function updateLocation(id: string, updates: Partial<Location>): Promise<void> {
  await db.locations.update(id, updates)
}

export async function deleteLocation(id: string): Promise<void> {
  await db.locations.delete(id)
}
