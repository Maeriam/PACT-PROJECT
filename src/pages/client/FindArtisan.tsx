import { useState, useMemo } from 'react'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import { MOCK_ARTISANS, NIGERIAN_STATES, SERVICES } from '../../data/mock'
import ArtisanCard from '../../components/ArtisanCard'
import { Button, Select, EmptyState } from '../../components/ui'

export default function FindArtisan() {
  const [search, setSearch] = useState('')
  const [service, setService] = useState('')
  const [state, setState] = useState('')
  const [city, setCity] = useState('')
  const [minRating, setMinRating] = useState('')
  const [verifiedOnly, setVerifiedOnly] = useState(false)
  const [sort, setSort] = useState('recommended')
  const [filtersOpen, setFiltersOpen] = useState(false)

  const cities = state ? NIGERIAN_STATES[state] ?? [] : []

  const results = useMemo(() => {
    let list = [...MOCK_ARTISANS]
    if (search) {
      const q = search.toLowerCase()
      list = list.filter(a =>
        a.firstName.toLowerCase().includes(q) ||
        a.lastName.toLowerCase().includes(q) ||
        a.services.some(s => s.toLowerCase().includes(q))
      )
    }
    if (service) list = list.filter(a => a.services.includes(service))
    if (state) list = list.filter(a => a.state === state)
    if (city) list = list.filter(a => a.city === city)
    if (minRating) list = list.filter(a => a.rating >= parseFloat(minRating))
    if (verifiedOnly) list = list.filter(a => a.verificationStatus === 'verified')

    if (sort === 'rating') list.sort((a, b) => b.rating - a.rating)
    else if (sort === 'experience') list.sort((a, b) => b.completedJobs - a.completedJobs)
    else if (sort === 'price_low') list.sort((a, b) => a.startingPrice - b.startingPrice)
    else list.sort((a, b) => b.rating - a.rating)
    return list
  }, [search, service, state, city, minRating, verifiedOnly, sort])

  const clearFilters = () => {
    setService(''); setState(''); setCity(''); setMinRating(''); setVerifiedOnly(false)
  }
  const hasFilters = service || state || city || minRating || verifiedOnly

  return (
    <div className="p-5 md:p-8 max-w-6xl mx-auto">
      <div className="mb-6">
        <h1 className="font-display font-bold text-2xl text-ink">Find an Artisan</h1>
        <p className="text-slate mt-1">Search and filter verified professionals across Nigeria.</p>
      </div>

      {/* Search bar */}
      <div className="flex gap-2 mb-4">
        <div className="flex-1 relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search by name or service..."
            className="w-full pl-9 pr-3 py-2.5 border border-line rounded-lg text-sm text-ink focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 bg-white"
          />
        </div>
        <Button variant="outline" onClick={() => setFiltersOpen(!filtersOpen)} className="flex-shrink-0">
          <SlidersHorizontal size={16} /> Filters {hasFilters && <span className="bg-primary text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center">!</span>}
        </Button>
      </div>

      {/* Filter panel */}
      {filtersOpen && (
        <div className="bg-white border border-line rounded-xl p-4 mb-4 shadow-sm">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
            <Select placeholder="All Services" value={service} onChange={e => setService(e.target.value)}>
              {SERVICES.map(s => <option key={s} value={s}>{s}</option>)}
            </Select>
            <Select placeholder="All States" value={state} onChange={e => { setState(e.target.value); setCity('') }}>
              {Object.keys(NIGERIAN_STATES).sort().map(s => <option key={s} value={s}>{s}</option>)}
            </Select>
            <Select placeholder={state ? 'All Cities' : 'State first'} value={city}
              onChange={e => setCity(e.target.value)} disabled={!state}>
              {cities.map(c => <option key={c} value={c}>{c}</option>)}
            </Select>
            <Select placeholder="Any Rating" value={minRating} onChange={e => setMinRating(e.target.value)}>
              <option value="4.5">4.5+ Stars</option>
              <option value="4.0">4.0+ Stars</option>
              <option value="3.5">3.5+ Stars</option>
            </Select>
            <Select value={sort} onChange={e => setSort(e.target.value)}>
              <option value="recommended">Recommended</option>
              <option value="rating">Highest Rated</option>
              <option value="experience">Most Experienced</option>
              <option value="price_low">Lowest Price</option>
            </Select>
          </div>
          <div className="flex items-center gap-4 mt-3">
            <label className="flex items-center gap-2 cursor-pointer text-sm text-ink">
              <input type="checkbox" checked={verifiedOnly} onChange={e => setVerifiedOnly(e.target.checked)}
                className="accent-primary" />
              Verified artisans only
            </label>
            {hasFilters && (
              <button onClick={clearFilters} className="flex items-center gap-1 text-sm text-danger hover:underline">
                <X size={13} /> Clear filters
              </button>
            )}
          </div>
        </div>
      )}

      <p className="text-sm text-slate mb-4">
        {results.length} artisan{results.length !== 1 ? 's' : ''} found
        {state && <> in {city || state}</>}
      </p>

      {results.length === 0 ? (
        <EmptyState
          icon="🔍"
          title="No artisans found"
          description="Try adjusting your filters or searching for a different service."
          action={<Button variant="outline" onClick={clearFilters}>Clear Filters</Button>}
        />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {results.map(a => <ArtisanCard key={a.id} artisan={a} basePath="/client" />)}
        </div>
      )}
    </div>
  )
}