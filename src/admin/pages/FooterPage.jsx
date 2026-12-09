import { useState, useEffect } from 'react';
import { apiGet, apiPut } from '../hooks/useAdminApi';
import { useAdminToast } from '../hooks/useAdminToast';
import { FOOTER } from '../../data/content';
import FormField from '../components/FormField';
import DynamicList from '../components/DynamicList';

export default function FooterPage() {
  const toast = useAdminToast();
  const [data, setData] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    apiGet('footer').then((d) => setData(d || { ...FOOTER }));
  }, []);

  async function handleSave() {
    setSaving(true);
    try {
      await apiPut('footer', data);
      toast('Footer berhasil disimpan', 'success');
    } catch {
      toast('Gagal menyimpan', 'error');
    } finally {
      setSaving(false);
    }
  }

  function updateColumn(col, items) {
    setData({ ...data, columns: { ...data.columns, [col]: items } });
  }

  if (!data) return <div className="admin-page"><p>Memuat...</p></div>;

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <h2>Footer Content</h2>
        <button type="button" className="admin-btn primary" onClick={handleSave} disabled={saving}>
          {saving ? 'Menyimpan...' : 'Simpan Perubahan'}
        </button>
      </div>

      <div className="admin-card">
        <h3 className="admin-card-title">Teks Footer & Kontak</h3>
        <div className="admin-form-grid">
          <FormField label="CTA Text" value={data.cta || ''} onChange={(v) => setData({ ...data, cta: v })} />
          <FormField
            label="Contact Email (Mailto Fallback)"
            type="email"
            value={data.contactEmail || ''}
            onChange={(v) => setData({ ...data, contactEmail: v })}
            placeholder="you@example.com"
            hint="Email tujuan untuk form kontak Let's Talk / Start a project."
          />
        </div>
        <FormField label="Tagline" type="textarea" value={data.tagline || ''} onChange={(v) => setData({ ...data, tagline: v })} rows={2} />
      </div>

      {['navigation', 'expertise', 'social'].map((col) => (
        <div key={col} className="admin-card">
          <h3 className="admin-card-title">{col.charAt(0).toUpperCase() + col.slice(1)} Links</h3>
          <DynamicList
            items={data.columns?.[col] || []}
            onChange={(items) => updateColumn(col, items)}
            addLabel={`Tambah ${col} link`}
            renderItem={(item, _idx, onChange) => (
              <div className="admin-link-row">
                <input
                  type="text"
                  value={item.label || ''}
                  onChange={(e) => onChange({ ...item, label: e.target.value })}
                  placeholder="Label"
                />
                <input
                  type="text"
                  value={item.href || ''}
                  onChange={(e) => onChange({ ...item, href: e.target.value })}
                  placeholder="URL / #section / mailto:..."
                />
              </div>
            )}
          />
        </div>
      ))}
    </div>
  );
}
