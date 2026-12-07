import { useState, useRef } from 'react';

export default function TagInput({ value = [], onChange, placeholder = 'Tambah tag...', label }) {
  const [inputVal, setInputVal] = useState('');
  const inputRef = useRef(null);

  function addTag(tag) {
    const trimmed = tag.trim();
    if (trimmed && !value.includes(trimmed)) {
      onChange([...value, trimmed]);
    }
    setInputVal('');
  }

  function removeTag(idx) {
    onChange(value.filter((_, i) => i !== idx));
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      addTag(inputVal);
    } else if (e.key === 'Backspace' && !inputVal && value.length) {
      removeTag(value.length - 1);
    }
  }

  return (
    <div className="admin-field">
      {label && <label>{label}</label>}
      <div className="admin-tag-input-wrap" onClick={() => inputRef.current?.focus()}>
        {value.map((tag, idx) => (
          <span key={`${tag}-${idx}`} className="admin-tag-chip">
            {tag}
            <button type="button" onClick={() => removeTag(idx)} aria-label={`Hapus ${tag}`}>×</button>
          </span>
        ))}
        <input
          ref={inputRef}
          type="text"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={() => inputVal && addTag(inputVal)}
          placeholder={value.length === 0 ? placeholder : ''}
          className="admin-tag-input"
        />
      </div>
    </div>
  );
}
