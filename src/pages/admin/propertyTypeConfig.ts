import type { PropertyType } from '../../types'

/** Property types the admin panel manages as first-class categories. */
export const managedTypes: PropertyType[] = ['Land', 'Plot', 'Commercial']

/** Types kept for older listings so they stay editable. */
export const legacyTypes: PropertyType[] = ['Apartment', 'Villa']

export const typeLabels: Record<PropertyType, string> = {
  Land: 'Land',
  Plot: 'Plot / Lot',
  Commercial: 'Commercial building',
  Apartment: 'Apartment',
  Villa: 'Villa',
}

export interface TypeFields {
  /** Label for the area input. */
  areaLabel: string
  /** Land is entered in sqft or acres. */
  allowAcres: boolean
  /** Plots require frontage x depth. */
  requiresDimensions: boolean
  /** Buildings require a floor count. */
  requiresFloors: boolean
  /** Buildings keep the richer apartment-style fields the API already supports. */
  showBuildingFields: boolean
}

const buildingFields: TypeFields = {
  areaLabel: 'Building area (sqft)',
  allowAcres: false,
  requiresDimensions: false,
  requiresFloors: true,
  showBuildingFields: true,
}

export const fieldsFor = (type: PropertyType): TypeFields => {
  switch (type) {
    case 'Land':
      return {
        areaLabel: 'Total land area',
        allowAcres: true,
        requiresDimensions: false,
        requiresFloors: false,
        showBuildingFields: false,
      }
    case 'Plot':
      return {
        areaLabel: 'Plot area (sqft)',
        allowAcres: false,
        requiresDimensions: true,
        requiresFloors: false,
        showBuildingFields: false,
      }
    case 'Commercial':
      return buildingFields
    default:
      return { ...buildingFields, requiresFloors: false }
  }
}
