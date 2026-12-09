import { useState, useEffect } from 'react';
import { apiGet, apiPut } from '../hooks/useAdminApi';
import { useAdminToast } from '../hooks/useAdminToast';
import { ACTIVITIES } from '../../data/content';
import FormField from '../components/FormField';
import TagInput from '../components/TagInput';
import ImageUploader from '../components/ImageUploader';
import ConfirmModal from '../components/ConfirmModal';

function emptyActivity() {
  return { role: '', event: '', year: '', badge: '', description: '', tags: [], link: '', image: '' };
}

export default function ActivitiesPage() {
  const toast = useAdminToast();
  const [data, setData] = useState(null);
  const [saving, setSaving] = useState(false);
  const [editIdx, setEditIdx] = useState(null);
  const [editItem, setEditItem] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  useEffect(() => {
    apiGet('activities').then((d) => {
      if (d) {
        setData(d);
      } else {
        setData({
          meta: { eyebrow: ACTIVITIES.eyebrow, heading: ACTIVITIES.heading, subheading: ACTIVITIES.subheading },
          items: [],
        });
      }
    });
  }, []);

  async function persist(nextData, successMessage = 'Activities berhasil disimpan') {
    setSaving(true);
    try {
      const saved = await apiPut('activities', nextData);
      setData(saved);
      toast(successMessage, 'success');
      return true;
    } catch {
      toast('Gagal menyimpan', 'error');
      return false;
    } finally {
      setSaving(false);
    }
  }

  function handleSave() {
    persist(data);
  }

  function addItem() { setEditItem(emptyActivity()); setEditIdx(-1); }

  async function saveItem() {
    const items = [...(data.items || [])];
    if (editIdx === -1) {
      items.push({ ...editItem, id: `act-${Date.now()}` });
    } else {
      items[editIdx] = { ...items[editIdx], ...editItem };
    }
    const nextData = { ...data, items };
    const ok = await persist(nextData, editIdx === -1 ? 'Activity ditambahkan & disimpan' : 'Activity diperbarui & disimpan');
    if (ok) {
      setEditItem(null);
      setEditIdx(null);
    }
  }

  async function deleteItem() {
    const nextData = { ...data, items: data.items.filter((_, i) => i !== deleteTarget) };
    const ok = await persist(nextData, 'Activity dihapus');
    if (ok) setDeleteTarget(null);
  }

  if (!data) return <div className="admin-page"><p>Memuat...</p></div>;

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <h2>Activities & Involvement</h2>
        <div className="admin-page-actions">
          <button type="button" className="admin-btn outline" onClick={addItem}>+ Tambah</button>
          <button type="button" className="admin-btn primary" onClick={handleSave} disabled={saving}>
            {saving ? 'Menyimpan...' : 'Simpan Header'}
          </button>
        </div>
      </div>

      <div className="admin-card">
        <h3 className="admin-card-title">Section Header</h3>
        <div className="admin-form-grid">
          <FormField label="Eyebrow" value={data.meta?.eyebrow ?? ''} onChange={(v) => setData({ ...data, meta: { ...data.meta, eyebrow: v } })} placeholder="Kosongkan untuk menyembunyikan" />
          <FormField label="Heading" value={data.meta?.heading ?? ''} onChange={(v) => setData({ ...data, meta: { ...data.meta, heading: v } })} placeholder="Kosongkan untuk menyembunyikan" />
          <FormField label="Subheading" value={data.meta?.subheading ?? ''} onChange={(v) => setData({ ...data, meta: { ...data.meta, subheading: v } })} placeholder="Kosongkan untuk menyembunyikan" />
        </div>
      </div>

      {editItem && (
        <div className="admin-card admin-edit-panel">
          <h3 className="admin-card-title">{editIdx === -1 ? 'Tambah' : 'Edit'} Activity</h3>
          <div className="admin-form-grid">
            <FormField label="Role" value={editItem.role} onChange={(v) => setEditItem({ ...editItem, role: v })} required />
            <FormField label="Event" value={editItem.event} onChange={(v) => setEditItem({ ...editItem, event: v })} required />
            <FormField label="Year" value={editItem.year} onChange={(v) => setEditItem({ ...editItem, year: v })} />
            <FormField label="Badge" value={editItem.badge} onChange={(v) => setEditItem({ ...editItem, badge: v })} placeholder="Bootcamp / Champion / Community" />
            <FormField label="Link Dokumen / Bukti (opsional)" value={editItem.link || ''} onChange={(v) => setEditItem({ ...editItem, link: v })} placeholder="https://..." />
          </div>
          <FormField label="Description" type="textarea" value={editItem.description} onChange={(v) => setEditItem({ ...editItem, description: v })} rows={3} />
          <TagInput label="Tags" value={editItem.tags || []} onChange={(v) => setEditItem({ ...editItem, tags: v })} />
          <ImageUploader label="Foto / Dokumen Bukti (opsional)" value={editItem.image || ''} onChange={(v) => setEditItem({ ...editItem, image: v })} />
          <div className="admin-edit-actions">
            <button type="button" className="admin-btn outline small" onClick={() => { setEditItem(null); setEditIdx(null); }}>Batal</button>
            <button type="button" className="admin-btn primary small" onClick={saveItem} disabled={saving}>
              {saving ? 'Menyimpan...' : 'Simpan Item'}
            </button>
          </div>
        </div>
      )}

      <div className="admin-card">
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Role</th>
                <th>Event</th>
                <th>Year</th>
                <th>Bukti</th>
                <th style={{ width: '7rem' }}>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {(data.items || []).map((item, idx) => (
                <tr key={item.id || idx}>
                  <td>{item.role}</td>
                  <td>{item.event}</td>
                  <td>{item.year}</td>
                  <td>
                    <div className="admin-portfolio-links">
                      {item.badge && <span className="admin-mini-tag">{item.badge}</span>}
                      {item.image && <span className="admin-link-badge">Dokumen</span>}
                      {item.link && <span className="admin-link-badge">Link</span>}
                    </div>
                  </td>
                  <td>
                    <div className="admin-row-actions">
                      <button type="button" className="admin-btn ghost small" onClick={() => { setEditIdx(idx); setEditItem({ ...item }); }}>Edit</button>
                      <button type="button" className="admin-btn danger-ghost small" onClick={() => setDeleteTarget(idx)}>Hapus</button>
                    </div>
                  </td>
                </tr>
              ))}
              {(!data.items || data.items.length === 0) && (
                <tr><td colSpan={5} className="admin-td-empty">Belum ada data (section disembunyikan di website publik)</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <ConfirmModal isOpen={deleteTarget !== null} message="Activity ini akan dihapus." onConfirm={deleteItem} onCancel={() => setDeleteTarget(null)} />
    </div>
  );
}
