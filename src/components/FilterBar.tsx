type Props = {
  species: string
  onSpeciesChange: (value: string) => void
  city: string
  onCityChange: (value: string) => void
  onlyAvailable: boolean
  onOnlyAvailableChange: (value: boolean) => void
  onReset: () => void
}
const FilterBar = ({
  species,
  onSpeciesChange,
  city,
  onCityChange,
  onlyAvailable,
  onOnlyAvailableChange,
  onReset,
}: Props) => {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-6 bg-white p-4 rounded-2xl border border-amber-200 shadow-sm">
      <select value={species} onChange={(e) => onSpeciesChange(e.target.value)} className="TextInput py-2 bg-white">
        <option value="All">All species</option>
        <option value="Dog">Dog</option>
        <option value="Cat">Cat</option>
      </select>
      <input
        type="text"
        placeholder="filter by City"
        value={city}
        onChange={(e) => onCityChange(e.target.value)}
        className="TextInput py-2 bg-white"
      />
      <label className="flex items-center gap-2 text-gray-700 cursor-pointer">
        Available only
        <input
          type="checkbox"
          checked={onlyAvailable}
          onChange={(e) => onOnlyAvailableChange(e.target.checked)}
          className="accent-amber-600 w-4 h-4"
        />
      </label>
      <button
        onClick={onReset}
        type="button"
        className="px-4 py-2 rounded-xl border border-amber-600 text-amber-700 font-medium hover:bg-amber-50 cursor-pointer">
        Reset
      </button>
    </div>
  )
}
export default FilterBar
