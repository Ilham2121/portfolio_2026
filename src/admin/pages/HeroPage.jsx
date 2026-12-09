import { useState, useEffect } from 'react';
import { apiGet, apiPut } from '../hooks/useAdminApi';
import { useAdminToast } from '../hooks/useAdminToast';
import { HERO } from '../../data/content';
import FormField from '../components/FormField';
import ImageUploader from '../components/ImageUploader';
import DynamicList from '../components/DynamicList';

export default function HeroPage() {
  const toast = useAdminToast();
  const [data, setData] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    apiGet('hero').then((d) => setData(d || { ...HERO }));
  }, []);

  async function handleSave() {
    setSaving(true);
    try {
      await apiPut('hero', data);
      toast('Hero berhasil disimpan', 'success');
    } catch {
      toast('Gagal menyimpan hero', 'error');
    } finally {
      setSaving(false);
    }
  }

  if (!data) return <div className="admin-page"><p>Memuat...</p></div>;

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <h2>Edit Hero Section</h2>
        <button type="button" className="admin-btn primary" onClick={handleSave} disabled={saving}>
          {saving ? 'Menyimpan...' : 'Simpan Perubahan'}
        </button>
      </div>

      <div className="admin-grid-2">
        <div className="admin-card">
          <h3 className="admin-card-title">Foto Hero — Base</h3>
          <ImageUploader
            label="Foto utama (base layer)"
            value={data.images?.base || ''}
            onChange={(v) => setData({ ...data, images: { ...data.images, base: v } })}
          />
        </div>

        <div className="admin-card">
          <h3 className="admin-card-title">Foto Hero — Reveal</h3>
          <ImageUploader
            label="Foto reveal (hover layer)"
            value={data.images?.reveal || ''}
            onChange={(v) => setData({ ...data, images: { ...data.images, reveal: v } })}
          />
        </div>
      </div>

      <div className="admin-card">
        <h3 className="admin-card-title">Teks Hero</h3>
        <div className="admin-form-grid">
          <FormField
            label="Eyebrow"
            value={data.eyebrow || ''}
            onChange={(v) => setData({ ...data, eyebrow: v })}
            placeholder="AI & Software Engineer"
          />
          <FormField
            label="Availability Badge"
            value={data.availability ?? HERO.availability}
            onChange={(v) => setData({ ...data, availability: v })}
            placeholder="Available for opportunities"
          />
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '.5rem', fontWeight: 500, fontSize: '.875rem', color: 'var(--foreground)' }}>
            Baris Teks Judul Utama (H1)
          </label>
          <DynamicList
            items={data.lines || []}
            onChange={(v) => setData({ ...data, lines: v })}
            addLabel="Tambah baris"
          />
        </div>

        <FormField
          label="Sub-text Hero"
          type="textarea"
          rows={3}
          value={data.subtext || ''}
          onChange={(v) => setData({ ...data, subtext: v })}
          placeholder="Hello, I'm Ilham..."
          hint="Teks pengantar atau perkenalan singkat yang tampil tepat di bawah teks judul utama hero."
        />
      </div>

      <div className="admin-card">
        <h3 className="admin-card-title">Call-to-Action & Status Bar</h3>
        <div className="admin-form-grid">
          <FormField
            label="CTA Primary"
            value={data.cta?.primary || ''}
            onChange={(v) => setData({ ...data, cta: { ...data.cta, primary: v } })}
          />
          <FormField
            label="CTA Secondary"
            value={data.cta?.secondary || ''}
            onChange={(v) => setData({ ...data, cta: { ...data.cta, secondary: v } })}
          />
          <FormField
            label="Status Left"
            value={data.status?.left || ''}
            onChange={(v) => setData({ ...data, status: { ...data.status, left: v } })}
          />
          <FormField
            label="Status Center"
            value={data.status?.center || ''}
            onChange={(v) => setData({ ...data, status: { ...data.status, center: v } })}
          />
          <FormField
            label="Status Right"
            value={data.status?.right || ''}
            onChange={(v) => setData({ ...data, status: { ...data.status, right: v } })}
          />
        </div>
      </div>
    </div>
  );
}
