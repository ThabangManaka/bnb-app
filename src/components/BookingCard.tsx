import { useMemo, useState } from 'react'
import type { Listing } from '../data'

export function BookingCard({ listing }: { listing: Listing }) {
  const [nights, setNights] = useState(4)
  const [booked, setBooked] = useState(false)
  const cleaning = 350
  const service = 220
  const total = useMemo(() => listing.price * nights + cleaning + service, [listing.price, nights])

  return (
    <aside className="booking">
      <div className="booking-price">
        <strong>R {listing.price.toLocaleString()}</strong> night
        <span>★ {listing.rating.toFixed(2)} · {listing.reviews} reviews</span>
      </div>
      <label>
        Nights
        <input
          type="number"
          min={1}
          max={30}
          value={nights}
          onChange={(event) => setNights(Number(event.target.value) || 1)}
        />
      </label>
      <button type="button" className="reserve" onClick={() => setBooked(true)}>
        {booked ? 'Reserved' : 'Reserve'}
      </button>
      <p className="fine">You will not be charged yet</p>
      <ul>
        <li>
          <span>
            R {listing.price.toLocaleString()} x {nights} nights
          </span>
          <span>R {(listing.price * nights).toLocaleString()}</span>
        </li>
        <li>
          <span>Cleaning fee</span>
          <span>R {cleaning}</span>
        </li>
        <li>
          <span>Service fee</span>
          <span>R {service}</span>
        </li>
      </ul>
      <div className="booking-total">
        <span>Total</span>
        <strong>R {total.toLocaleString()}</strong>
      </div>
    </aside>
  )
}
