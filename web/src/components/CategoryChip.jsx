// Pill-shaped filter chip. Selected = orange fill; unselected = white w/ border.
export default function CategoryChip({ label, selected = false, onClick }) {
  return (
    <button
      type="button"
      className={`chip ${selected ? 'is-selected' : ''}`}
      aria-pressed={selected}
      onClick={onClick}
    >
      {label}
    </button>
  )
}
