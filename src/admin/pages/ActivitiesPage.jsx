import { useState, useEffect } from 'react';
import { apiGet, apiPut } from '../hooks/useAdminApi';
import { useAdminToast } from '../AdminApp';
import { ACTIVITIES } from '../../data/content';
import FormField from '../components/FormField';
import TagInput from '../components/TagInput';
import ImageUploader from '../components/ImageUploader';
import ConfirmModal from '../components/ConfirmModal';

function emptyActivity() {
  return { role: '', event: '', year: '', badge: '', description: '', tags: [], image: '' };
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
          items: ACTIVITIES.items.map((a, i) => ({ ...a, id: `act-${i}`, image: '' })),
        });
      }
    });
  }, []);

  async function handleSave() {
    setSaving(true);
    try {
      await apiPut('activities', data);
      toast('Activities berhasil disimpan', 'success');
    } catch {
      toast('Gagal menyimpan', 'error');
    } finally {
      setSaving(false);
    }
  }

  function addItem() { setEditItem(emptyActivity()); setEditIdx(-1); }

  function saveItem() {
    const items = [...(data.items || [])];
    if (editIdx === -1) {
      items.push({ ...editItem, id: `act-${Date.now()}` });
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
        <h2>Activities & Involvement</h2>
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
          <h3 className="admin-card-title">{editIdx === -1 ? 'Tambah' : 'Edit'} Activity</h3>
          <div className="admin-form-grid">
            <FormField label="Role" value={editItem.role} onChange={(v) => setEditItem({ ...editItem, role: v })} required />
            <FormField label="Event" value={editItem.event} onChange={(v) => setEditItem({ ...editItem, event: v })} required />
            <FormField label="Year" value={editItem.year} onChange={(v) => setEditItem({ ...editItem, year: v })} />
            <FormField label="Badge" value={editItem.badge} onChange={(v) => setEditItem({ ...editItem, badge: v })} placeholder="Champion / Community / Research" />
          </div>
          <FormField label="Description" type="textarea" value={editItem.description} onChange={(v) => setEditItem({ ...editItem, description: v })} rows={3} />
          <TagInput label="Tags" value={editItem.tags || []} onChange={(v) => setEditItem({ ...editItem, tags: v })} />
          <ImageUploader label="Event Photo (opsional)" value={editItem.image || ''} onChange={(v) => setEditItem({ ...editItem, image: v })} />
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
              <th>Role</th>
              <th>Event</th>
              <th>Year</th>
              <th>Badge</th>
              <th style={{ width: '7rem' }}>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {(data.items || []).map((item, idx) => (
              <tr key={item.id || idx}>
                <td>{item.role}</td>
                <td>{item.event}</td>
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

      <ConfirmModal isOpen={deleteTarget !== null} message="Activity ini akan dihapus." onConfirm={deleteItem} onCancel={() => setDeleteTarget(null)} />
    </div>
  );
}
