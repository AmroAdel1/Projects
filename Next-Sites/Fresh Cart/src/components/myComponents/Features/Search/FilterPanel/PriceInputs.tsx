import { useEffect, useState } from "react"

type PriceInputsProps = {
  min?: number
  max?: number
  onChange: (min?: number, max?: number) => void
}

// applies 600ms after the last keystroke; remounted (via key) when the URL changes
export default function PriceInputs({ min, max, onChange }: PriceInputsProps) {
  const [minValue, setMinValue] = useState(min?.toString() ?? "")
  const [maxValue, setMaxValue] = useState(max?.toString() ?? "")

  useEffect(() => {
    const id = setTimeout(() => {
      const nextMin = minValue === "" ? undefined : Number(minValue)
      const nextMax = maxValue === "" ? undefined : Number(maxValue)
      if (Number.isNaN(nextMin) || Number.isNaN(nextMax)) return
      if (nextMin === min && nextMax === max) return
      onChange(nextMin, nextMax)
    }, 600)
    return () => clearTimeout(id)
  }, [minValue, maxValue, min, max, onChange])

  const inputClass =
    "w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500"

  return (
    <div className="mb-3 grid grid-cols-2 gap-3">
      <label className="block">
        <span className="mb-1 block text-xs text-gray-500">Min (EGP)</span>
        <input
          type="number"
          min={0}
          inputMode="numeric"
          placeholder="0"
          value={minValue}
          onChange={(e) => setMinValue(e.target.value)}
          className={inputClass}
        />
      </label>
      <label className="block">
        <span className="mb-1 block text-xs text-gray-500">Max (EGP)</span>
        <input
          type="number"
          min={0}
          inputMode="numeric"
          placeholder="No limit"
          value={maxValue}
          onChange={(e) => setMaxValue(e.target.value)}
          className={inputClass}
        />
      </label>
    </div>
  )
}
