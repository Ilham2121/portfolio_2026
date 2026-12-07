import { useState, useEffect } from 'react';
import { apiGet, apiPut } from '../hooks/useAdminApi';
import { useAdminToast } from '../AdminApp';
import { CERTIFICATIONS } from '../../data/content';
import FormField from '../components/FormField';
import TagInput from '../components/TagInput';
import ImageUploader from '../components/ImageUploader';
import ConfirmModal from '../components/ConfirmModal';

function emptyCert() {
  return { title: '', issuer: '', year: '', badge: '', credentialId: '', skills: [], link: '#', image: '' };
}

export default function CertificationsPage() {
  const toast = useAdminToast();
  const [data, setData] = useState(null);
  const [saving, setSaving] = useState(false);
  const [editIdx, setEditIdx] = useState(null);
  const [editItem, setEditItem] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  useEffect(() => {
    apiGet('certifications').then((d) => {
      if (d) {
        setData(d);
      } else {
        setData({
          meta: {
            eyebrow: CERTIFICATIONS.eyebrow,
            heading: CERTIFICATIONS.heading,
            subheading: CERTIFICATIONS.subheading,
          },
          items: CERTIFICATIONS.items.map((c, i) => ({ ...c, id: `cert-${i}`, image: '' })),
        });
      }
    });
  }, []);

  async function handleSave() {
    setSaving(true);
    try {
      await apiPut('certifications', data);
      toast('Certifications berhasil disimpan', 'success');
    } catch {
      toast('Gagal menyimpan', 'error');
    } finally {
      setSaving(false);
    }
  }

  function addItem() { setEditItem(emptyCert()); setEditIdx(-1); }

  function saveItem() {
    const items = [...(data.items || [])];
    if (editIdx === -1) {
      items.push({ ...editItem, id: `cert-${Date.now()}` });
    } else {
      items[editIdx] = { ...items[editIdx], ...editItem };
    }
    setData({ ...data, items });
    setEditItem(null);
    setEditIdx(null);
  }

  function deleteItem() {
    setData({ ...data, items: data.items.filter((_, i) => i !== deleteTarget) });
    setDeleteTarget(null);
  }

  if (!data) return <div className="admin-page"><p>Memuat...</p></div>;

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <h2>Credentials / Certifications</h2>
        <div className="admin-page-actions">
          <button className="admin-btn outline" onClick={addItem}>+ Tambah</button>
          <button className="admin-btn primary" onClick={handleSave} disabled={saving}>
            {saving ? 'Menyimpan...' : 'Simpan'}
          </button>
        </div>
      </div>

      <div className="admin-card">
        <h3 className="admin-card-title">Section Header</h3>
        <div className="admin-form-grid">
          <FormField label="Eyebrow" value={data.meta?.eyebrow || ''} onChange={(v) => setData({ ...data, meta: { ...data.meta, eyebrow: v } })} />
          <FormField label="Heading" value={data.meta?.heading || ''} onChange={(v) => setData({ ...data, meta: { ...data.meta, heading: v } })} />
          <FormField label="Subheading" value={data.meta?.subheading || ''} onChange={(v) => setData({ ...data, meta: { ...data.meta, subheading: v } })} />
        </div>
      </div>

      {editItem && (
        <div className="admin-card admin-edit-panel">
          <h3 className="admin-card-title">{editIdx === -1 ? 'Tambah' : 'Edit'} Certification</h3>
          <div className="admin-form-grid">
            <FormField label="Title" value={editItem.title} onChange={(v) => setEditItem({ ...editItem, title: v })} required />
            <FormField label="Issuer" value={editItem.issuer} onChange={(v) => setEditItem({ ...editItem, issuer: v })} required />
            <FormField label="Year" value={editItem.year} onChange={(v) => setEditItem({ ...editItem, year: v })} />
            <FormField label="Badge Type" value={editItem.badge} onChange={(v) => setEditItem({ ...editItem, badge: v })} placeholder="Specialty / Professional / Certified" />
            <FormField label="Credential ID" value={editItem.credentialId} onChange={(v) => setEditItem({ ...editItem, credentialId: v })} />
            <FormField label="Verification Link" value={editItem.link} onChange={(v) => setEditItem({ ...editItem, link: v })} />
          </div>
          <TagInput label="Skills" value={editItem.skills || []} onChange={(v) => setEditItem({ ...editItem, skills: v })} />
          <ImageUploader label="Badge Image (opsional)" value={editItem.image || ''} onChange={(v) => setEditItem({ ...editItem, image: v })} />
          <div className="admin-edit-actions">
            <button className="admin-btn outline small" onClick={() => { setEditItem(null); setEditIdx(null); }}>Batal</button>
            <button className="admin-btn primary small" onClick={saveItem}>Simpan</button>
          </div>
        </div>
      )}

      <div className="admin-card">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Issuer</th>
              <th>Year</th>
              <th>Badge</th>
              <th style={{ width: '7rem' }}>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {(data.items || []).map((item, idx) => (
              <tr key={item.id || idx}>
                <td>{item.title}</td>
                <td>{item.issuer}</td>
                <td>{item.year}</td>
                <td><span className="admin-mini-tag">{item.badge}</span></td>
                <td>
                  <div className="admin-row-actions">
                    <button className="admin-btn ghost small" onClick={() => { setEditIdx(idx); setEditItem({ ...item }); }}>Edit</button>
                    <button className="admin-btn danger-ghost small" onClick={() => setDeleteTarget(idx)}>Hapus</button>
                  </div>
                </td>
              </tr>
            ))}
            {(!data.items || data.items.length === 0) && (
              <tr><td colSpan={5} className="admin-td-empty">Belum ada data</td></tr>
            )}
          </tbody>
        </table>
      </div>

      <ConfirmModal isOpen={deleteTarget !== null} message="Certification ini akan dihapus." onConfirm={deleteItem} onCancel={() => setDeleteTarget(null)} />
    </div>
  );
}
