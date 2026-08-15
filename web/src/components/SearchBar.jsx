// Rounded search input with a leading magnifier icon. Controlled component.
export default function SearchBar({
  value,
  onChange,
  placeholder = 'Cari keterampilan, misalnya "servis motor"…',
}) {
  return (
    <div className="searchbar">
      <span className="searchbar__icon" aria-hidden="true">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
          <path
            d="m20 20-3.2-3.2"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <input
        type="search"
        className="searchbar__input"
        value={value}
        placeholder={placeholder}
        aria-label="Cari konten"
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  )
}
