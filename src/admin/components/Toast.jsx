export default function Toast({ toasts, onDismiss }) {
  if (!toasts.length) return null;

  return (
    <div className="admin-toast-container">
      {toasts.map((t) => (
        <div key={t.id} className={`admin-toast ${t.type}`} onClick={() => onDismiss(t.id)}>
          <span className="admin-toast-icon">{t.type === 'success' ? '✓' : t.type === 'error' ? '✕' : 'ℹ'}</span>
          <span>{t.message}</span>
        </div>
      ))}
    </div>
  );
}
