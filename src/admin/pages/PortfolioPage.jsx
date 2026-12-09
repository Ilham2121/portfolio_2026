import { useState, useEffect } from 'react';
import { apiGet, apiPut } from '../hooks/useAdminApi';
import { useAdminToast } from '../hooks/useAdminToast';
import { PORTFOLIO } from '../../data/content';
import FormField from '../components/FormField';
import TagInput from '../components/TagInput';
import ImageUploader from '../components/ImageUploader';
import ConfirmModal from '../components/ConfirmModal';

function emptyProject() {
  return {
    name: '',
    category: '',
    year: '',
    description: '',
    tags: [],
    image: '',
    githubUrl: '',
    liveUrl: '',
  };
}

export default function PortfolioPage() {
  const toast = useAdminToast();
  const [data, setData] = useState(null);
  const [saving, setSaving] = useState(false);
  const [editIdx, setEditIdx] = useState(null);
  const [editItem, setEditItem] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  useEffect(() => {
    apiGet('portfolio').then((d) => {
      if (d) {
        setData({
          meta: {
            eyebrow: d.meta?.eyebrow ?? 'Portfolio',
            heading: d.meta?.heading ?? 'Selected Work',
            subheading: d.meta?.subheading ?? '',
          },
          items: d.items || [],
        });
      } else {
        setData({
          meta: { eyebrow: 'Portfolio', heading: 'Selected Work', subheading: '' },
          items: PORTFOLIO.map((p, i) => ({ ...p, id: `port-${i}`, image: '', githubUrl: '', liveUrl: '' })),
        });
      }
    });
  }, []);

  async function persist(nextData, successMessage = 'Portfolio berhasil disimpan') {
    setSaving(true);
    try {
      const saved = await apiPut('portfolio', nextData);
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

  function addItem() {
    setEditItem(emptyProject());
    setEditIdx(-1);
  }

  async function saveItem() {
    const items = [...(data.items || [])];
    if (editIdx === -1) {
      items.push({ ...editItem, id: `port-${Date.now()}` });
    } else {
      items[editIdx] = { ...items[editIdx], ...editItem };
    }
    const nextData = { ...data, items };
    const ok = await persist(nextData, editIdx === -1 ? 'Project ditambahkan & disimpan' : 'Project diperbarui & disimpan');
    if (ok) {
      setEditItem(null);
      setEditIdx(null);
    }
  }

  async function deleteItem() {
    const nextData = { ...data, items: data.items.filter((_, i) => i !== deleteTarget) };
    const ok = await persist(nextData, 'Project dihapus');
    if (ok) setDeleteTarget(null);
  }

  if (!data) return <div className="admin-page"><p>Memuat...</p></div>;

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <h2>Portfolio</h2>
        <div className="admin-page-actions">
          <button type="button" className="admin-btn outline" onClick={addItem}>+ Tambah Project</button>
          <button type="button" className="admin-btn primary" onClick={handleSave} disabled={saving}>
            {saving ? 'Menyimpan...' : 'Simpan Header'}
          </button>
        </div>
      </div>

      <div className="admin-card">
        <h3 className="admin-card-title">Section Header</h3>
        <div className="admin-form-grid">
          <FormField
            label="Eyebrow"
            value={data.meta?.eyebrow ?? ''}
            onChange={(v) => setData({ ...data, meta: { ...data.meta, eyebrow: v } })}
            placeholder="Portfolio"
          />
          <FormField
            label="Heading"
            value={data.meta?.heading ?? ''}
            onChange={(v) => setData({ ...data, meta: { ...data.meta, heading: v } })}
            placeholder="Selected Work"
          />
          <FormField
            label="Subheading (opsional)"
            value={data.meta?.subheading ?? ''}
            onChange={(v) => setData({ ...data, meta: { ...data.meta, subheading: v } })}
            placeholder="Kosongkan untuk menyembunyikan"
          />
        </div>
      </div>

      {editItem && (
        <div className="admin-card admin-edit-panel">
          <h3 className="admin-card-title">{editIdx === -1 ? 'Tambah' : 'Edit'} Project</h3>
          <div className="admin-form-grid">
            <FormField label="Nama Project" value={editItem.name} onChange={(v) => setEditItem({ ...editItem, name: v })} required />
            <FormField label="Category" value={editItem.category} onChange={(v) => setEditItem({ ...editItem, category: v })} placeholder="AI / ML" />
            <FormField label="Tahun" value={editItem.year} onChange={(v) => setEditItem({ ...editItem, year: v })} placeholder="2025" />
            <FormField label="GitHub URL (Opsional)" value={editItem.githubUrl || ''} onChange={(v) => setEditItem({ ...editItem, githubUrl: v })} placeholder="https://github.com/username/project" />
            <FormField label="Live Project URL (Opsional)" value={editItem.liveUrl || ''} onChange={(v) => setEditItem({ ...editItem, liveUrl: v })} placeholder="https://myproject.com" />
          </div>
          <FormField label="Description" type="textarea" value={editItem.description} onChange={(v) => setEditItem({ ...editItem, description: v })} rows={3} />
          <TagInput label="Tags" value={editItem.tags || []} onChange={(v) => setEditItem({ ...editItem, tags: v })} />
          <ImageUploader
            label="Screenshot / Cover"
            value={editItem.image || ''}
            onChange={(v) => setEditItem({ ...editItem, image: v })}
          />
          <div className="admin-edit-actions">
            <button type="button" className="admin-btn outline small" onClick={() => { setEditItem(null); setEditIdx(null); }}>Batal</button>
            <button type="button" className="admin-btn primary small" onClick={saveItem} disabled={saving}>
              {saving ? 'Menyimpan...' : 'Simpan Project'}
            </button>
          </div>
        </div>
      )}

      <div className="admin-portfolio-grid">
        {(data.items || []).map((item, idx) => (
          <div key={item.id || idx} className="admin-portfolio-card">
            {item.image ? (
              <img src={item.image} alt={item.name} className="admin-portfolio-thumb" />
            ) : (
              <div className="admin-portfolio-thumb-empty">No image</div>
            )}
            <div className="admin-portfolio-info">
              <h4>{item.name || 'Untitled'}</h4>
              <span>{item.category} — {item.year}</span>
              {(item.githubUrl || item.liveUrl) && (
                <div className="admin-portfolio-links">
                  {item.githubUrl && <span className="admin-link-badge">GitHub</span>}
                  {item.liveUrl && <span className="admin-link-badge">Live</span>}
                </div>
              )}
              <div className="admin-portfolio-tags">
                {(item.tags || []).map((t) => <span key={t} className="admin-mini-tag">{t}</span>)}
              </div>
            </div>
            <div className="admin-row-actions">
              <button type="button" className="admin-btn ghost small" onClick={() => { setEditIdx(idx); setEditItem({ ...item }); }}>Edit</button>
              <button type="button" className="admin-btn danger-ghost small" onClick={() => setDeleteTarget(idx)}>Hapus</button>
            </div>
          </div>
        ))}
      </div>

      <ConfirmModal
        isOpen={deleteTarget !== null}
        message="Project ini akan dihapus."
        onConfirm={deleteItem}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
