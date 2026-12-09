import { useState, useEffect } from 'react';
import { apiGet, apiPut } from '../hooks/useAdminApi';
import { useAdminToast } from '../hooks/useAdminToast';
import { WORK_EXPERIENCE } from '../../data/content';
import {
  sortExperiencesNewestFirst,
  formatPeriodFromDates,
  parsePeriodToDates,
} from '../../utils/experienceDate';
import FormField from '../components/FormField';
import TagInput from '../components/TagInput';
import DynamicList from '../components/DynamicList';
import ConfirmModal from '../components/ConfirmModal';

function emptyExp() {
  return {
    startDate: '',
    endDate: '',
    isCurrent: false,
    period: '',
    role: '',
    company: '',
    type: '',
    location: '',
    description: '',
    achievements: [],
    skills: [],
  };
}

export default function ExperiencePage() {
  const toast = useAdminToast();
  const [data, setData] = useState(null);
  const [saving, setSaving] = useState(false);
  const [editIdx, setEditIdx] = useState(null);
  const [editItem, setEditItem] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  useEffect(() => {
    apiGet('experience').then((d) => {
      if (d) {
        setData({
          ...d,
          items: sortExperiencesNewestFirst(d.items || []),
        });
      } else {
        const defaultItems = WORK_EXPERIENCE.items.map((item, i) => {
          const parsed = parsePeriodToDates(item.period);
          return {
            ...item,
            id: `exp-${i}`,
            startDate: parsed.startDate,
            endDate: parsed.endDate,
            isCurrent: parsed.isCurrent,
          };
        });
        setData({
          meta: {
            eyebrow: WORK_EXPERIENCE.eyebrow,
            heading: WORK_EXPERIENCE.heading,
            subheading: WORK_EXPERIENCE.subheading,
          },
          items: sortExperiencesNewestFirst(defaultItems),
        });
      }
    });
  }, []);

  async function persist(nextData, successMessage = 'Experience berhasil disimpan') {
    setSaving(true);
    try {
      const payload = {
        ...nextData,
        items: sortExperiencesNewestFirst(nextData.items || []),
      };
      const saved = await apiPut('experience', payload);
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
    setEditItem(emptyExp());
    setEditIdx(-1);
  }

  function openEdit(item, idx) {
    const dates = (!item.startDate && !item.endDate && item.period)
      ? parsePeriodToDates(item.period)
      : { startDate: item.startDate || '', endDate: item.endDate || '', isCurrent: Boolean(item.isCurrent) };

    setEditIdx(idx);
    setEditItem({
      ...item,
      startDate: item.startDate || dates.startDate || '',
      endDate: item.endDate || dates.endDate || '',
      isCurrent: item.isCurrent !== undefined ? Boolean(item.isCurrent) : Boolean(dates.isCurrent),
      period: item.period || formatPeriodFromDates(dates.startDate, dates.endDate, dates.isCurrent),
    });
  }

  function handleStartDateChange(startDate) {
    setEditItem((prev) => ({
      ...prev,
      startDate,
      period: formatPeriodFromDates(startDate, prev.endDate, prev.isCurrent),
    }));
  }

  function handleEndDateChange(endDate) {
    setEditItem((prev) => ({
      ...prev,
      endDate,
      period: formatPeriodFromDates(prev.startDate, endDate, prev.isCurrent),
    }));
  }

  function handleCurrentToggle(isCurrent) {
    setEditItem((prev) => {
      const nextEndDate = isCurrent ? '' : prev.endDate;
      return {
        ...prev,
        isCurrent,
        endDate: nextEndDate,
        period: formatPeriodFromDates(prev.startDate, nextEndDate, isCurrent),
      };
    });
  }

  async function saveItem() {
    const period = formatPeriodFromDates(editItem.startDate, editItem.endDate, editItem.isCurrent) || editItem.period;
    const itemToSave = {
      ...editItem,
      period,
    };

    let nextItems = [...(data.items || [])];
    if (editIdx === -1) {
      nextItems.push({ ...itemToSave, id: `exp-${Date.now()}` });
    } else {
      nextItems[editIdx] = { ...nextItems[editIdx], ...itemToSave };
    }

    nextItems = sortExperiencesNewestFirst(nextItems);
    const ok = await persist(
      { ...data, items: nextItems },
      editIdx === -1 ? 'Experience ditambahkan & disimpan' : 'Experience diperbarui & disimpan'
    );
    if (ok) {
      setEditItem(null);
      setEditIdx(null);
    }
  }

  async function deleteItem() {
    const items = data.items.filter((_, i) => i !== deleteTarget);
    const ok = await persist({ ...data, items }, 'Experience dihapus');
    if (ok) setDeleteTarget(null);
  }

  if (!data) return <div className="admin-page"><p>Memuat...</p></div>;

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <h2>Work Experience</h2>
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
          <h3 className="admin-card-title">{editIdx === -1 ? 'Tambah' : 'Edit'} Experience</h3>
          <div className="admin-form-grid">
            <FormField
              label="Tanggal Mulai"
              type="date"
              value={editItem.startDate || ''}
              onChange={handleStartDateChange}
              required
            />
            <div>
              <FormField
                label="Tanggal Selesai"
                type="date"
                value={editItem.endDate || ''}
                onChange={handleEndDateChange}
                disabled={editItem.isCurrent}
              />
              <label className="admin-checkbox" style={{ marginTop: '0.375rem' }}>
                <input
                  type="checkbox"
                  checked={Boolean(editItem.isCurrent)}
                  onChange={(e) => handleCurrentToggle(e.target.checked)}
                />
                <span>Masih bekerja di sini</span>
              </label>
            </div>
            <FormField label="Role" value={editItem.role} onChange={(v) => setEditItem({ ...editItem, role: v })} required />
            <FormField label="Company" value={editItem.company} onChange={(v) => setEditItem({ ...editItem, company: v })} required />
            <FormField label="Type" value={editItem.type} onChange={(v) => setEditItem({ ...editItem, type: v })} placeholder="Full-Time" />
            <FormField label="Location" value={editItem.location} onChange={(v) => setEditItem({ ...editItem, location: v })} placeholder="Remote" />
          </div>
          <FormField label="Description" type="textarea" value={editItem.description} onChange={(v) => setEditItem({ ...editItem, description: v })} rows={3} />
          <div className="admin-field">
            <label>Achievements</label>
            <DynamicList
              items={editItem.achievements || []}
              onChange={(v) => setEditItem({ ...editItem, achievements: v })}
              addLabel="Tambah achievement"
            />
          </div>
          <TagInput label="Skills" value={editItem.skills || []} onChange={(v) => setEditItem({ ...editItem, skills: v })} />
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
              <th>Period</th>
              <th>Role</th>
              <th>Company</th>
              <th>Type</th>
              <th style={{ width: '7rem' }}>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {(data.items || []).map((item, idx) => (
              <tr key={item.id || idx}>
                <td>{item.period || formatPeriodFromDates(item.startDate, item.endDate, item.isCurrent)}</td>
                <td>{item.role}</td>
                <td>{item.company}</td>
                <td>{item.type}</td>
                <td>
                  <div className="admin-row-actions">
                    <button className="admin-btn ghost small" onClick={() => openEdit(item, idx)}>Edit</button>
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
      </div>

      <ConfirmModal
        isOpen={deleteTarget !== null}
        message="Experience ini akan dihapus."
        onConfirm={deleteItem}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
