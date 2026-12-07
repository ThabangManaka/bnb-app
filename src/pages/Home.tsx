import { useMemo, useState } from 'react'
import { CategoryBar } from '../components/CategoryBar'
import { ListingCard } from '../components/ListingCard'
import { listings } from '../data'

export function Home() {
  const [category, setCategory] = useState('')
  const [query, setQuery] = useState('')

  const visible = useMemo(
    () =>
      listings.filter((listing) => {
        const matchCategory = !category || listing.category === category
        const haystack = `${listing.title} ${listing.location}`.toLowerCase()
        return matchCategory && haystack.includes(query.toLowerCase())
      }),
    [category, query],
  )

  return (
    <main className="home">
      <label className="filter">
        Search
        <input
          value={query}
          placeholder="Cape Town, cabin, beach..."
          onChange={(event) => setQuery(event.target.value)}
        />
      </label>
      <CategoryBar active={category} onChange={setCategory} />
      <section className="grid">
        {visible.map((listing) => (
          <ListingCard key={listing.id} listing={listing} />
        ))}
      </section>
      {visible.length === 0 ? <p className="empty">No stays match that search.</p> : null}
    </main>
  )
}
