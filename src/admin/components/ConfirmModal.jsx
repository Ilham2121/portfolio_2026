import { useState } from 'react';

export default function ConfirmModal({ isOpen, title = 'Konfirmasi', message, onConfirm, onCancel }) {
  const [busy, setBusy] = useState(false);

  if (!isOpen) return null;

  async function handleConfirm() {
    setBusy(true);
    try {
      await onConfirm();
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="admin-modal-overlay" onClick={onCancel}>
      <div className="admin-modal-box" onClick={(e) => e.stopPropagation()}>
        <h3 className="admin-modal-title">{title}</h3>
        <p className="admin-modal-message">{message}</p>
        <div className="admin-modal-actions">
          <button className="admin-btn outline small" onClick={onCancel} disabled={busy}>
            Batal
          </button>
          <button className="admin-btn danger small" onClick={handleConfirm} disabled={busy}>
            {busy ? 'Menghapus...' : 'Hapus'}
          </button>
        </div>
      </div>
    </div>
  );
}
