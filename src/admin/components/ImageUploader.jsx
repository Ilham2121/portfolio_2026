import { useRef, useState } from 'react';
import { apiUploadImage } from '../hooks/useAdminApi';

const ALLOWED_TYPES = ['image/png', 'image/jpeg', 'image/webp', 'image/avif'];

export default function ImageUploader({
  value,
  onChange,
  label = 'Upload gambar',
  accept = 'image/png,image/jpeg,image/webp,image/avif',
  maxSizeMB = 5,
}) {
  const inputRef = useRef(null);
  const [dragOver, setDragOver] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  async function processFile(file) {
    setError('');
    if (!file) return;
    if (!ALLOWED_TYPES.includes(file.type)) {
      setError('Format tidak didukung. Gunakan PNG, JPG, WebP, atau AVIF.');
      return;
    }
    if (file.size > maxSizeMB * 1024 * 1024) {
      setError(`Ukuran file melebihi ${maxSizeMB}MB`);
      return;
    }

    setUploading(true);
    try {
      const url = await apiUploadImage(file);
      onChange(url);
    } catch (err) {
      setError(err?.message || 'Gagal mengupload gambar');
    } finally {
      setUploading(false);
    }
  }

  function handleDrop(e) {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    processFile(file);
  }

  function handleChange(e) {
    processFile(e.target.files[0]);
  }

  function handleRemove(e) {
    e.stopPropagation();
    onChange('');
    if (inputRef.current) inputRef.current.value = '';
  }

  return (
    <div className="admin-field">
      <label>{label}</label>
      <div
        className={`admin-img-uploader ${dragOver ? 'drag-over' : ''} ${value ? 'has-preview' : ''}`}
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        onClick={() => !uploading && inputRef.current?.click()}
      >
        {uploading ? (
          <div className="admin-img-placeholder">
            <span className="admin-spinner" />
            <span>Mengupload gambar...</span>
          </div>
        ) : value ? (
          <div className="admin-img-preview-wrap">
            <img src={value} alt="Preview" className="admin-img-preview" />
            <div className="admin-img-overlay">
              <button type="button" className="admin-btn small outline" onClick={handleRemove}>
                Hapus
              </button>
              <span>Klik untuk ganti</span>
            </div>
          </div>
        ) : (
          <div className="admin-img-placeholder">
            <span className="admin-img-icon">📁</span>
            <span>Drag & drop atau klik untuk upload</span>
            <span className="admin-img-hint">PNG, JPG, WebP, AVIF — maks {maxSizeMB}MB</span>
          </div>
        )}
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          onChange={handleChange}
          style={{ display: 'none' }}
        />
      </div>
      {error && <span className="admin-field-error">{error}</span>}
    </div>
  );
}
