// Friendly empty-state placeholder with an icon, title, message and optional action.
export default function EmptyState({
  title = 'Belum ada apa-apa di sini',
  message,
  icon,
  action,
}) {
  return (
    <div className="empty">
      <div className="empty__icon">
        {icon || (
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M6 4h9l5 5v11a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Z"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path d="M14 4v5h5" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          </svg>
        )}
      </div>
      <h3 className="empty__title">{title}</h3>
      {message && <p className="empty__text">{message}</p>}
      {action}
    </div>
  )
}
