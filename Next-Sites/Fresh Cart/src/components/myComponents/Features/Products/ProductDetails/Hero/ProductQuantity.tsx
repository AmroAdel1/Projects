import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faMinus, faPlus } from "@fortawesome/free-solid-svg-icons"

type Props = {
  quantity: number
  maxQty: number
  stock: number
  onChange: (quantity: number) => void
}

export default function ProductQuantity({
  quantity,
  maxQty,
  stock,
  onChange,
}: Props) {
  return (
    <div className="mb-6">
      <label
        htmlFor="quantity"
        className="mb-2 block text-sm font-medium text-gray-700"
      >
        Quantity
      </label>
      <div className="flex items-center gap-4">
        <div className="flex items-center overflow-hidden rounded-lg border-2 border-gray-200">
          <button
            type="button"
            onClick={() => onChange(quantity - 1)}
            disabled={quantity <= 1}
            aria-label="Decrease quantity"
            className="px-4 py-3 text-gray-600 transition hover:bg-gray-100 hover:text-primary-600 disabled:opacity-50"
          >
            <FontAwesomeIcon icon={faMinus} />
          </button>
          <input
            id="quantity"
            type="number"
            min={1}
            max={maxQty}
            value={quantity}
            onChange={(e) => onChange(e.target.valueAsNumber)}
            className="w-16 border-0 text-center text-lg font-medium focus:ring-0 focus:outline-none"
          />
          <button
            type="button"
            onClick={() => onChange(quantity + 1)}
            disabled={quantity >= maxQty}
            aria-label="Increase quantity"
            className="px-4 py-3 text-gray-600 transition hover:bg-gray-100 hover:text-primary-600 disabled:opacity-50"
          >
            <FontAwesomeIcon icon={faPlus} />
          </button>
        </div>
        <span className="text-sm text-gray-500">{stock} available</span>
      </div>
    </div>
  )
}
