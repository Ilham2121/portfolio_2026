import { useState, useEffect } from 'react';
import { apiGet, apiPut } from '../hooks/useAdminApi';
import { useAdminToast } from '../AdminApp';
import { STATS } from '../../data/content';
import FormField from '../components/FormField';

export default function StatsPage() {
  const toast = useAdminToast();
  const [data, setData] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    apiGet('stats').then((d) => {
      if (d) {
        setData(d);
      } else {
        setData({ items: STATS.map((s, i) => ({ ...s, id: `stat-${i}` })) });
      }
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

  function updateItem(idx, field, val) {
    const items = [...data.items];
    items[idx] = { ...items[idx], [field]: field === 'value' ? Number(val) || 0 : val };
    setData({ ...data, items });
  }

  if (!data) return <div className="admin-page"><p>Memuat...</p></div>;

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <h2>Statistics</h2>
        <button className="admin-btn primary" onClick={handleSave} disabled={saving}>
          {saving ? 'Menyimpan...' : 'Simpan Perubahan'}
        </button>
      </div>

      <div className="admin-stats-grid">
        {(data.items || []).map((stat, idx) => (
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
          </div>
        ))}
      </div>
    </div>
  );
}
