import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faStar } from "@fortawesome/free-solid-svg-icons"
import {
  faStar as faStarEmpty,
  faStarHalfStroke,
} from "@fortawesome/free-regular-svg-icons"

export default function StarRating({ rating }: { rating: number }) {
  const safe = Math.min(5, Math.max(0, rating))
  const stars = Number.isNaN(safe)
    ? []
    : Array.from({ length: 5 }, (_, index) => safe - index)

  return (
    <div
      role="img"
      aria-label={`Rated ${rating} out of 5`}
      className="flex text-yellow-400"
    >
      {stars.map((value, index) => (
        <FontAwesomeIcon
          key={index}
          icon={
            value >= 1
              ? faStar
              : value >= 0.5
                ? faStarHalfStroke
                : faStarEmpty
          }
        />
      ))}
    </div>
  )
}
