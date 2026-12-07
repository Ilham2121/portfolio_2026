export default function DynamicList({ items = [], onChange, renderItem, addLabel = 'Tambah item' }) {
  function handleAdd() {
    onChange([...items, '']);
  }

  function handleChange(idx, val) {
    const next = [...items];
    next[idx] = val;
    onChange(next);
  }

  function handleRemove(idx) {
    onChange(items.filter((_, i) => i !== idx));
  }

  return (
    <div className="admin-dynamic-list">
      {items.map((item, idx) => (
        <div key={idx} className="admin-dynamic-row">
          {renderItem ? (
            renderItem(item, idx, (val) => handleChange(idx, val))
          ) : (
            <input
              type="text"
              value={item}
              onChange={(e) => handleChange(idx, e.target.value)}
              placeholder={`Item ${idx + 1}`}
            />
          )}
          <button
            type="button"
            className="admin-btn icon-only danger-ghost"
            onClick={() => handleRemove(idx)}
            aria-label="Hapus item"
          >
            ×
          </button>
        </div>
      ))}
      <button type="button" className="admin-btn outline small" onClick={handleAdd}>
        + {addLabel}
      </button>
    </div>
  );
}
