import { useEffect, useState } from 'react';

// Shows the real photo from /public/images; falls back to a warm gradient + emoji if missing.
export default function SmartImage({ src, alt, emoji = '🍬', className = '' }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed || !src) {
    return (
      <div role="img" aria-label={alt} className={`flex items-center justify-center bg-gradient-to-br from-gold-light via-gold to-maroon-light text-5xl ${className}`}>
        <span className="drop-shadow-lg">{emoji}</span>
      </div>
    );
  }
  return <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} className={`object-cover ${className}`} />;
}