import { useState } from 'react';
import { ImagePlus, Trash2 } from 'lucide-react';
import SmartImage from '@/components/common/SmartImage';
import { assetUrl, errorMessage } from '@/services/api';
import { uploadImage } from '@/services/adminService';
import { btnSm } from './ui';

const MAX = 8;
const OK_TYPE = /^image\/(jpeg|png|webp)$/;

/** Extra photos for a product. Upload several at once and remove any of them. The main photo is set separately. */
export default function GalleryField({ value, onChange, emoji = '🍬', onBusyChange }) {
    const [uploading, setUploading] = useState(false);
    const [error, setError] = useState('');

    const onFiles = async (e) => {
        const files = Array.from(e.target.files || []);
        e.target.value = '';
        if (!files.length) return;
        const room = MAX - value.length;
        if (room <= 0) return setError(`You can add up to ${MAX} extra photos. Remove one first.`);
        const picked = files.slice(0, room);
        if (picked.some((f) => !OK_TYPE.test(f.type) || f.size > 5 * 1024 * 1024)) return setError('Each photo must be a JPG, PNG or WEBP under 5 MB.');
        setUploading(true);
        onBusyChange?.(true);
        setError('');
        const added = [];
        let message = files.length > room ? `Only ${room} photo(s) were added. The limit is ${MAX}.` : '';
        try {
            for (const file of picked) added.push((await uploadImage(file)).url);
        } catch (err) {
            message = errorMessage(err);
        } finally {
            if (added.length) onChange([...value, ...added]);
            setError(message);
            setUploading(false);
            onBusyChange?.(false);
        }
    };

    return (
        <div>
            <span className="text-sm font-medium">More photos (optional, up to {MAX})</span>
            {value.length > 0 && (
                <ul className="mt-2 grid grid-cols-4 gap-2 sm:grid-cols-6">
                    {value.map((url, i) => (
                        <li key={url} className="relative">
                            <SmartImage src={assetUrl(url)} alt={`Extra photo ${i + 1}`} emoji={emoji} className="aspect-square w-full rounded-lg !text-xl" />
                            <button type="button" aria-label={`Remove extra photo ${i + 1}`} disabled={uploading} onClick={() => onChange(value.filter((u) => u !== url))}
                                className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-white text-red-600 shadow ring-1 ring-red-200 disabled:opacity-50"><Trash2 size={12} /></button>
                        </li>
                    ))}
                </ul>
            )}
            <div className="mt-2">
                <label className={`${btnSm} cursor-pointer`}><ImagePlus size={14} />{uploading ? 'Uploading…' : 'Add photos'}
                    <input type="file" multiple accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={onFiles} disabled={uploading || value.length >= MAX} /></label>
            </div>
            {error && <span role="alert" className="mt-1 block text-xs text-red-600">{error}</span>}
        </div>
    );
}