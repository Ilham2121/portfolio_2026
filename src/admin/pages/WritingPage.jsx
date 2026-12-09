import { useState, useEffect } from 'react';
import { apiGet, apiPut } from '../hooks/useAdminApi';
import { useAdminToast } from '../hooks/useAdminToast';
import { WRITING } from '../../data/content';
import FormField from '../components/FormField';
import TagInput from '../components/TagInput';
import ImageUploader from '../components/ImageUploader';
import ConfirmModal from '../components/ConfirmModal';

function emptyArticle() {
  return { title: '', readTime: '', date: '', platform: '', summary: '', tags: [], link: '', image: '' };
}

export default function WritingPage() {
  const toast = useAdminToast();
  const [data, setData] = useState(null);
  const [saving, setSaving] = useState(false);
  const [editIdx, setEditIdx] = useState(null);
  const [editItem, setEditItem] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  useEffect(() => {
    apiGet('writing').then((d) => {
      if (d) {
        setData(d);
      } else {
        setData({
          meta: { eyebrow: WRITING.eyebrow, heading: WRITING.heading, subheading: WRITING.subheading },
          items: [],
        });
      }
    });
  }, []);

  async function persist(nextData, successMessage = 'Writing berhasil disimpan') {
    setSaving(true);
    try {
      const saved = await apiPut('writing', nextData);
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

  function addItem() { setEditItem(emptyArticle()); setEditIdx(-1); }

  async function saveItem() {
    const items = [...(data.items || [])];
    if (editIdx === -1) {
      items.push({ ...editItem, id: `wr-${Date.now()}` });
    } else {
      items[editIdx] = { ...items[editIdx], ...editItem };
    }
    const nextData = { ...data, items };
    const ok = await persist(nextData, editIdx === -1 ? 'Artikel ditambahkan & disimpan' : 'Artikel diperbarui & disimpan');
    if (ok) {
      setEditItem(null);
      setEditIdx(null);
    }
  }

  async function deleteItem() {
    const nextData = { ...data, items: data.items.filter((_, i) => i !== deleteTarget) };
    const ok = await persist(nextData, 'Artikel dihapus');
    if (ok) setDeleteTarget(null);
  }

  if (!data) return <div className="admin-page"><p>Memuat...</p></div>;

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <h2>Writing & Insights</h2>
        <div className="admin-page-actions">
          <button type="button" className="admin-btn outline" onClick={addItem}>+ Tambah Artikel</button>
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
          <h3 className="admin-card-title">{editIdx === -1 ? 'Tambah' : 'Edit'} Artikel</h3>
          <div className="admin-form-grid">
            <FormField label="Title" value={editItem.title} onChange={(v) => setEditItem({ ...editItem, title: v })} required />
            <FormField label="Read Time" value={editItem.readTime} onChange={(v) => setEditItem({ ...editItem, readTime: v })} placeholder="5 min read" />
            <FormField label="Date" value={editItem.date} onChange={(v) => setEditItem({ ...editItem, date: v })} placeholder="January 2025" />
            <FormField label="Platform" value={editItem.platform} onChange={(v) => setEditItem({ ...editItem, platform: v })} placeholder="Medium / Technical Article" />
            <FormField label="Link" value={editItem.link} onChange={(v) => setEditItem({ ...editItem, link: v })} placeholder="https://..." />
          </div>
          <FormField label="Summary" type="textarea" value={editItem.summary} onChange={(v) => setEditItem({ ...editItem, summary: v })} rows={3} />
          <TagInput label="Tags" value={editItem.tags || []} onChange={(v) => setEditItem({ ...editItem, tags: v })} />
          <ImageUploader label="Thumbnail (opsional)" value={editItem.image || ''} onChange={(v) => setEditItem({ ...editItem, image: v })} />
          <div className="admin-edit-actions">
            <button type="button" className="admin-btn outline small" onClick={() => { setEditItem(null); setEditIdx(null); }}>Batal</button>
            <button type="button" className="admin-btn primary small" onClick={saveItem} disabled={saving}>
              {saving ? 'Menyimpan...' : 'Simpan Artikel'}
            </button>
          </div>
        </div>
      )}

      <div className="admin-card">
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Date</th>
                <th>Platform</th>
                <th>Read Time</th>
                <th style={{ width: '7rem' }}>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {(data.items || []).map((item, idx) => (
                <tr key={item.id || idx}>
                  <td>{item.title}</td>
                  <td>{item.date}</td>
                  <td>{item.platform}</td>
                  <td>{item.readTime}</td>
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

      <ConfirmModal isOpen={deleteTarget !== null} message="Artikel ini akan dihapus." onConfirm={deleteItem} onCancel={() => setDeleteTarget(null)} />
    </div>
  );
}
