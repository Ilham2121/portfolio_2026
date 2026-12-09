import { useState, useEffect } from 'react';
import { apiGet, apiPut } from '../hooks/useAdminApi';
import { useAdminToast } from '../hooks/useAdminToast';
import { ABOUT } from '../../data/content';
import FormField from '../components/FormField';

export default function AboutPage() {
  const toast = useAdminToast();
  const [data, setData] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    apiGet('about').then((d) => {
      const initial = d || { ...ABOUT };
      if (!initial.text) {
        initial.text = [initial.heading, initial.headingMuted].filter(Boolean).join(' ') || ABOUT.text;
      }
      setData(initial);
    });
  }, []);

  async function handleSave() {
    setSaving(true);
    try {
      await apiPut('about', data);
      toast('About berhasil disimpan', 'success');
    } catch {
      toast('Gagal menyimpan about', 'error');
    } finally {
      setSaving(false);
    }
  }

  if (!data) return <div className="admin-page"><p>Memuat...</p></div>;

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <h2>Edit About Me</h2>
        <button className="admin-btn primary" onClick={handleSave} disabled={saving}>
          {saving ? 'Menyimpan...' : 'Simpan Perubahan'}
        </button>
      </div>

      <div className="admin-card">
        <h3 className="admin-card-title">Konten About</h3>
        <FormField
          label="Eyebrow"
          value={data.eyebrow || ''}
          onChange={(v) => setData({ ...data, eyebrow: v })}
          placeholder="About Me"
        />
        <FormField
          label="Teks Konten About"
          type="textarea"
          value={data.text !== undefined ? data.text : [data.heading, data.headingMuted].filter(Boolean).join(' ')}
          onChange={(v) => setData({ ...data, text: v })}
          placeholder="I partner with ambitious teams to ship AI-driven products, scalable software, and the architecture that holds them together."
          rows={5}
        />
      </div>
    </div>
  );
}
