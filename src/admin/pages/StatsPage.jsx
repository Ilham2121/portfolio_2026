import { useState, useEffect } from 'react';
import { apiGet, apiPut } from '../hooks/useAdminApi';
import { useAdminToast } from '../hooks/useAdminToast';
import FormField from '../components/FormField';
import ConfirmModal from '../components/ConfirmModal';

export default function StatsPage() {
  const toast = useAdminToast();
  const [data, setData] = useState(null);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);

  useEffect(() => {
    apiGet('stats').then((d) => {
      setData(d || { items: [] });
    });
  }, []);

  async function handleSave() {
    setSaving(true);
    try {
      await apiPut('stats', data);
      toast('Stats berhasil disimpan', 'success');
    } catch {
      toast('Gagal menyimpan', 'error');
    } finally {
      setSaving(false);
    }
  }

  function addItem() {
    const items = [...(data.items || []), { id: `stat-${Date.now()}`, value: 0, suffix: '+', label: 'New Metric' }];
    setData({ ...data, items });
  }

  function updateItem(idx, field, val) {
    const items = [...data.items];
    items[idx] = { ...items[idx], [field]: field === 'value' ? Number(val) || 0 : val };
    setData({ ...data, items });
  }

  function deleteItem() {
    setData({ ...data, items: data.items.filter((_, i) => i !== deleteTarget) });
    setDeleteTarget(null);
  }

  if (!data) return <div className="admin-page"><p>Memuat...</p></div>;

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <h2>Statistics</h2>
        <div className="admin-page-actions">
          <button type="button" className="admin-btn outline" onClick={addItem}>+ Tambah Stat</button>
          <button type="button" className="admin-btn primary" onClick={handleSave} disabled={saving}>
            {saving ? 'Menyimpan...' : 'Simpan Perubahan'}
          </button>
        </div>
      </div>

      {(!data.items || data.items.length === 0) ? (
        <div className="admin-card">
          <p className="admin-td-empty">Belum ada statistik (section disembunyikan di website publik). Klik &ldquo;+ Tambah Stat&rdquo; bila ingin menampilkan metrik.</p>
        </div>
      ) : (
        <div className="admin-stats-grid">
          {data.items.map((stat, idx) => (
            <div key={stat.id || idx} className="admin-card">
              <div className="admin-stat-preview">
                <span className="admin-stat-value">{stat.value}{stat.suffix}</span>
                <span className="admin-stat-label">{stat.label}</span>
              </div>
              <div className="admin-form-grid">
                <FormField
                  label="Value"
                  type="number"
                  value={String(stat.value)}
                  onChange={(v) => updateItem(idx, 'value', v)}
                />
                <FormField
                  label="Suffix"
                  value={stat.suffix}
                  onChange={(v) => updateItem(idx, 'suffix', v)}
                  placeholder="+ / % / K"
                />
                <FormField
                  label="Label"
                  value={stat.label}
                  onChange={(v) => updateItem(idx, 'label', v)}
                />
              </div>
              <div className="admin-row-actions">
                <button type="button" className="admin-btn danger-ghost small" onClick={() => setDeleteTarget(idx)}>
                  Hapus
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmModal
        isOpen={deleteTarget !== null}
        message="Statistik ini akan dihapus."
        onConfirm={deleteItem}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
