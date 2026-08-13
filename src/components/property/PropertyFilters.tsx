import type { PropertyStatus } from '../../types'
import {
  bedroomOptions,
  sortOptions,
  statusOptions,
  typeOptions,
  type PropertyFilterValues,
  type SortOption,
} from './filterOptions'
import './PropertyFilters.css'

interface PropertyFiltersProps {
  values: PropertyFilterValues
  resultCount: number
  onChange: (values: PropertyFilterValues) => void
  onReset: () => void
}

export function PropertyFilters({
  values,
  resultCount,
  onChange,
  onReset,
}: PropertyFiltersProps) {
  const update = <Key extends keyof PropertyFilterValues>(
    key: Key,
    value: PropertyFilterValues[Key],
  ) => onChange({ ...values, [key]: value })

  return (
    <section className="filters" aria-label="Property filters">
      <div className="filters__search">
        <label className="filters__label" htmlFor="filter-search">
          Search
        </label>
        <input
          id="filter-search"
          type="search"
          placeholder="Try “Whitefield”, “villa”, “2BHK”…"
          value={values.search}
          onChange={(event) => update('search', event.target.value)}
        />
      </div>

      <div className="filters__chips" role="group" aria-label="Filter by property type">
        {typeOptions.map((type) => (
          <button
            key={type}
            type="button"
            className={type === values.type ? 'filters__chip filters__chip--active' : 'filters__chip'}
            aria-pressed={type === values.type}
            onClick={() => update('type', type)}
          >
            {type}
          </button>
        ))}
      </div>

      <div className="filters__selects">
        <div className="filters__field">
          <label className="filters__label" htmlFor="filter-status">
            Availability
          </label>
          <select
            id="filter-status"
            value={values.status}
            onChange={(event) => update('status', event.target.value as PropertyStatus | 'All')}
          >
            {statusOptions.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>

        <div className="filters__field">
          <label className="filters__label" htmlFor="filter-bedrooms">
            Bedrooms
          </label>
          <select
            id="filter-bedrooms"
            value={values.bedrooms}
            onChange={(event) => update('bedrooms', Number(event.target.value))}
          >
            {bedroomOptions.map((count) => (
              <option key={count} value={count}>
                {count === 0 ? 'Any' : `${count}+ BHK`}
              </option>
            ))}
          </select>
        </div>

        <div className="filters__field">
          <label className="filters__label" htmlFor="filter-sort">
            Sort by
          </label>
          <select
            id="filter-sort"
            value={values.sort}
            onChange={(event) => update('sort', event.target.value as SortOption)}
          >
            {sortOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="filters__footer">
        <p className="filters__count" role="status">
          {resultCount} {resultCount === 1 ? 'property' : 'properties'} found
        </p>
        <button className="filters__reset" type="button" onClick={onReset}>
          Reset filters
        </button>
      </div>
    </section>
  )
}
