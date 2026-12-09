import { useState, useEffect } from 'react';
import { apiGet, apiPut } from '../hooks/useAdminApi';
import { useAdminToast } from '../hooks/useAdminToast';
import { TECH_STACK } from '../../data/content';
import FormField from '../components/FormField';
import TagInput from '../components/TagInput';
import ConfirmModal from '../components/ConfirmModal';

function emptySkill() {
  return { name: '', category: '', highlight: false };
}

function emptyCategory() {
  return { title: '', description: '', skills: [] };
}

export default function SkillsPage() {
  const toast = useAdminToast();
  const [data, setData] = useState(null);
  const [tab, setTab] = useState('row1');
  const [saving, setSaving] = useState(false);
  const [editIdx, setEditIdx] = useState(null);
  const [editItem, setEditItem] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  useEffect(() => {
    apiGet('skills').then((d) => {
      if (d) {
        setData(d);
      } else {
        setData({
          meta: { eyebrow: TECH_STACK.eyebrow, heading: TECH_STACK.heading },
          row1: TECH_STACK.row1.map((s, i) => ({ ...s, id: `r1-${i}` })),
          row2: TECH_STACK.row2.map((s, i) => ({ ...s, id: `r2-${i}` })),
          categories: TECH_STACK.categories.map((c, i) => ({ ...c, id: `cat-${i}` })),
        });
      }
    });
  }, []);

  async function persist(nextData, successMessage = 'Skills berhasil disimpan') {
    setSaving(true);
    try {
      const saved = await apiPut('skills', nextData);
      setData(saved);
      toast(successMessage, 'success');
      return true;
    } catch {
      toast('Gagal menyimpan skills', 'error');
      return false;
    } finally {
      setSaving(false);
    }
  }

  function handleSave() {
    persist(data);
  }

  function currentList() {
    if (tab === 'categories') return data.categories || [];
    return data[tab] || [];
  }

  function addItem() {
    if (tab === 'categories') {
      setEditItem(emptyCategory());
    } else {
      setEditItem(emptySkill());
    }
    setEditIdx(-1);
  }

  async function saveItem() {
    const list = [...currentList()];
    if (editIdx === -1) {
      list.push({ ...editItem, id: `${tab}-${Date.now()}` });
    } else {
      list[editIdx] = { ...list[editIdx], ...editItem };
    }
    const ok = await persist(
      { ...data, [tab]: list },
      editIdx === -1 ? 'Item ditambahkan & disimpan' : 'Item diperbarui & disimpan'
    );
    if (ok) {
      setEditItem(null);
      setEditIdx(null);
    }
  }

  async function deleteItem() {
    const list = currentList().filter((_, i) => i !== deleteTarget);
    const ok = await persist({ ...data, [tab]: list }, 'Item dihapus');
    if (ok) setDeleteTarget(null);
  }

  if (!data) return <div className="admin-page"><p>Memuat...</p></div>;

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <h2>Skills / Tools</h2>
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
          <FormField
            label="Eyebrow"
            value={data.meta?.eyebrow || ''}
            onChange={(v) => setData({ ...data, meta: { ...data.meta, eyebrow: v } })}
          />
          <FormField
            label="Heading"
            value={data.meta?.heading || ''}
            onChange={(v) => setData({ ...data, meta: { ...data.meta, heading: v } })}
          />
        </div>
      </div>

      <div className="admin-tabs">
        {['row1', 'row2', 'categories'].map((t) => (
          <button
            key={t}
            className={`admin-tab ${tab === t ? 'active' : ''}`}
            onClick={() => { setTab(t); setEditItem(null); setEditIdx(null); }}
          >
            {t === 'row1' ? 'Marquee Row 1' : t === 'row2' ? 'Marquee Row 2' : 'Domain Categories'}
          </button>
        ))}
      </div>

      {editItem && (
        <div className="admin-card admin-edit-panel">
          <h3 className="admin-card-title">{editIdx === -1 ? 'Tambah' : 'Edit'} {tab === 'categories' ? 'Category' : 'Skill'}</h3>
          {tab === 'categories' ? (
            <>
              <FormField label="Title" value={editItem.title} onChange={(v) => setEditItem({ ...editItem, title: v })} required />
              <FormField label="Description" type="textarea" value={editItem.description} onChange={(v) => setEditItem({ ...editItem, description: v })} rows={2} />
              <TagInput label="Skills" value={editItem.skills || []} onChange={(v) => setEditItem({ ...editItem, skills: v })} placeholder="Tambah skill..." />
            </>
          ) : (
            <>
              <FormField label="Name" value={editItem.name} onChange={(v) => setEditItem({ ...editItem, name: v })} required />
              <FormField label="Category" value={editItem.category} onChange={(v) => setEditItem({ ...editItem, category: v })} required />
              <label className="admin-checkbox">
                <input type="checkbox" checked={editItem.highlight || false} onChange={(e) => setEditItem({ ...editItem, highlight: e.target.checked })} />
                Highlight
              </label>
            </>
          )}
          <div className="admin-edit-actions">
            <button className="admin-btn outline small" onClick={() => { setEditItem(null); setEditIdx(null); }}>Batal</button>
            <button className="admin-btn primary small" onClick={saveItem}>Simpan</button>
          </div>
        </div>
      )}

      <div className="admin-card">
        <div className="admin-table-wrap">
          <table className="admin-table">
          <thead>
            <tr>
              {tab === 'categories' ? (
                <>
                  <th>Title</th>
                  <th>Description</th>
                  <th>Skills</th>
                  <th style={{ width: '7rem' }}>Aksi</th>
                </>
              ) : (
                <>
                  <th>Name</th>
                  <th>Category</th>
                  <th>Highlight</th>
                  <th style={{ width: '7rem' }}>Aksi</th>
                </>
              )}
            </tr>
          </thead>
          <tbody>
            {currentList().map((item, idx) => (
              <tr key={item.id || idx}>
                {tab === 'categories' ? (
                  <>
                    <td>{item.title}</td>
                    <td className="admin-td-truncate">{item.description}</td>
                    <td>{item.skills?.join(', ')}</td>
                  </>
                ) : (
                  <>
                    <td>{item.name}</td>
                    <td>{item.category}</td>
                    <td>{item.highlight ? '✓' : '—'}</td>
                  </>
                )}
                <td>
                  <div className="admin-row-actions">
                    <button className="admin-btn ghost small" onClick={() => { setEditIdx(idx); setEditItem({ ...item }); }}>Edit</button>
                    <button className="admin-btn danger-ghost small" onClick={() => setDeleteTarget(idx)}>Hapus</button>
                  </div>
                </td>
              </tr>
            ))}
            {currentList().length === 0 && (
              <tr><td colSpan={4} className="admin-td-empty">Belum ada data</td></tr>
            )}
          </tbody>
        </table>
        </div>
      </div>

      <ConfirmModal
        isOpen={deleteTarget !== null}
        message="Item ini akan dihapus secara permanen."
        onConfirm={deleteItem}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
