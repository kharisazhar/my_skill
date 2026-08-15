// Spinner with optional label. Set `full` to center within a tall viewport area.
export default function Loader({ label = 'Memuat…', full = false }) {
  return (
    <div className={`loader ${full ? 'loader--full' : ''}`}>
      <div className="loader__ring spin" />
      <span className="text-sm">{label}</span>
    </div>
  )
}
