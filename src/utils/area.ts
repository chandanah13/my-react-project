const SQFT_PER_ACRE = 43560

export const sqftToAcres = (areaSqft: number): number => areaSqft / SQFT_PER_ACRE

export const acresToSqft = (acres: number): number => Math.round(acres * SQFT_PER_ACRE)

/** Land areas are large, so square feet are shown with an acre equivalent. */
export const formatArea = (areaSqft: number): string => {
  const sqft = `${areaSqft.toLocaleString('en-IN')} sqft`
  if (areaSqft < SQFT_PER_ACRE / 10) {
    return sqft
  }
  return `${sqft} (${sqftToAcres(areaSqft).toFixed(2)} acres)`
}
