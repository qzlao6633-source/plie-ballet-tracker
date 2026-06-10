import Dexie, { type Table } from 'dexie'
import type { ClassRecord, ClassType, Location } from './schema'
import { DEFAULT_CLASS_TYPES, DEFAULT_LOCATIONS } from './schema'

export class PliéDB extends Dexie {
  classes!: Table<ClassRecord, string>
  classTypes!: Table<ClassType, string>
  locations!: Table<Location, string>

  constructor() {
    super('plie-db')

    this.version(1).stores({
      classes: 'id, date, classTypeId, locationId',
      classTypes: 'id, sortOrder',
      locations: 'id',
    })

    this.on('populate', () => this.seedDefaults())
  }

  private async seedDefaults() {
    await this.classTypes.bulkAdd(DEFAULT_CLASS_TYPES)
    await this.locations.bulkAdd(DEFAULT_LOCATIONS)
  }
}

export const db = new PliéDB()
