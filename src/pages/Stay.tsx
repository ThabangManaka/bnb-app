import { Link, useParams } from 'react-router-dom'
import { BookingCard } from '../components/BookingCard'
import { listings } from '../data'

export function Stay() {
  const { id } = useParams()
  const listing = listings.find((item) => item.id === id) ?? listings[0]

  return (
    <main className="stay">
      <Link to="/" className="back">
        ← Stays
      </Link>
      <h1>{listing.title}</h1>
      <p className="stay-sub">
        ★ {listing.rating.toFixed(2)} · {listing.reviews} reviews · {listing.location}
      </p>
      <div className="gallery">
        {listing.images.map((image) => (
          <img key={image} src={image} alt="" />
        ))}
      </div>
      <div className="stay-body">
        <section>
          <div className="host">
            <img src={listing.hostAvatar} alt="" />
            <div>
              <h2>Hosted by {listing.host}</h2>
              <p>
                {listing.guests} guests · {listing.bedrooms} bedrooms · {listing.beds} beds · {listing.baths} baths
              </p>
            </div>
          </div>
          <p className="copy">{listing.description}</p>
          <h3>What this place offers</h3>
          <ul className="amenities">
            {listing.amenities.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
        <BookingCard listing={listing} />
      </div>
    </main>
  )
}
