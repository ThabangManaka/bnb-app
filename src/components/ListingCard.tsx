import { Link } from 'react-router-dom'
import type { Listing } from '../data'

export function ListingCard({ listing }: { listing: Listing }) {
  return (
    <Link to={`/stays/${listing.id}`} className="card">
      <div className="card-photo">
        <img src={listing.images[0]} alt={listing.title} />
        <span className="guest-fav">Guest favourite</span>
      </div>
      <div className="card-meta">
        <h3>{listing.location}</h3>
        <span>★ {listing.rating.toFixed(2)}</span>
      </div>
      <p>{listing.title}</p>
      <strong>R {listing.price.toLocaleString()} </strong>
      <span className="night">night</span>
    </Link>
  )
}
