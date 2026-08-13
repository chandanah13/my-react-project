import type { ListingType } from '../models/Property.js'

const formatIndianAmount = (value: number): string => {
  if (value >= 10_000_000) {
    return `₹${(value / 10_000_000).toFixed(2).replace(/\.00$/, '')} Cr`
  }
  if (value >= 100_000) {
    return `₹${(value / 100_000).toFixed(2).replace(/\.00$/, '')} Lakh`
  }
  return `₹${value.toLocaleString('en-IN')}`
}

/** Builds the display label used on cards and detail pages, e.g. "₹1.35 Cr" or "₹38,000 / month". */
export const buildPriceLabel = (price: number, listingType: ListingType): string =>
  listingType === 'Rent'
    ? `${formatIndianAmount(price)} / month`
    : formatIndianAmount(price)
