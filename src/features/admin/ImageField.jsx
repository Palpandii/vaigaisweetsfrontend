import { useState } from 'react';
import { Trash2, Upload } from 'lucide-react';
import SmartImage from '@/components/common/SmartImage';
import { assetUrl, errorMessage } from '@/services/api';
import { uploadImage } from '@/services/adminService';
import { btnSm, inputCls } from './ui';

/** Photo picker used by products, categories and banners: preview, upload, paste a path/URL, or remove. */
export default function ImageField({ label = 'Photo', value, onChange, emoji = '🍬', previewClass = 'h-16 w-16', error = '', hint = '', onBusyChange }) {
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');

  const busy = (v) => { setUploading(v); onBusyChange?.(v); };

  const onFile = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (!/^image\/(jpeg|png|webp)$/.test(file.type)) return setUploadError('Choose a JPG, PNG or WEBP image.');
    if (file.size > 5 * 1024 * 1024) return setUploadError('Image must be under 5 MB.');
    busy(true);
    setUploadError('');
    try { const { url } = await uploadImage(file); onChange(url); } catch (err) { setUploadError(errorMessage(err)); } finally { busy(false); }
  };

  const shownError = uploadError || error;
  return (
    <div>
      <span className="text-sm font-medium">{label}</span>
      <div className="mt-1 flex items-start gap-3">
        <SmartImage src={assetUrl(value)} alt="Preview" emoji={emoji} className={`${previewClass} shrink-0 rounded-lg !text-2xl`} />
        <div className="min-w-0 flex-1 space-y-2">
          <input aria-label={`${label} path or URL`} className={inputCls} value={value} onChange={(e) => onChange(e.target.value)} placeholder="/uploads/… or https://…" maxLength={300} />
          <div className="flex flex-wrap gap-2">
            <label className={`${btnSm} cursor-pointer`}><Upload size={14} />{uploading ? 'Uploading…' : value ? 'Replace photo' : 'Upload photo'}<input type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={onFile} disabled={uploading} /></label>
            {value && <button type="button" className={btnSm} onClick={() => { setUploadError(''); onChange(''); }} disabled={uploading}><Trash2 size={14} />Remove photo</button>}
          </div>
          {hint && <p className="text-xs text-brown/60">{hint}</p>}
          {shownError && <span role="alert" className="block text-xs text-red-600">{shownError}</span>}
        </div>
      </div>
    </div>
  );
}
