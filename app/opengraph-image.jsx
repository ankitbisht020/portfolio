import { ImageResponse } from 'next/og';
import { getData } from '@/lib/getData';
import { SITE_URL } from '@/lib/siteUrl';

// The preview card shown when the site is shared on LinkedIn, WhatsApp, X, Slack…
export const alt = 'Portfolio preview';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const revalidate = 3600;

// Satori (the renderer behind ImageResponse) only reads PNG and JPEG, and a slow
// image host must not break the card, so the photo is fetched here and skipped on failure.
const loadPhoto = async (url) => {
  if (typeof url !== 'string' || !/^https?:\/\//.test(url)) return null;
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(4000) });
    const type = res.headers.get('content-type') || '';
    if (!res.ok || !/image\/(png|jpe?g)/.test(type)) return null;
    const bytes = Buffer.from(await res.arrayBuffer());
    return `data:${type.split(';')[0]};base64,${bytes.toString('base64')}`;
  } catch {
    return null;
  }
};

export default async function OpenGraphImage() {
  const data = (await getData()) || {};
  const name = data.main?.name || 'Portfolio';
  // "Full Stack Developer | Backend & AI" → main line plus a smaller second line.
  const [role, ...focus] = (data.about?.title || 'Developer').split('|').map((p) => p.trim()).filter(Boolean);
  const available = data.freelance?.available !== false;
  const status = data.freelance?.status || 'Available for freelance projects';
  const chips = (data.services || []).map((s) => s.title).filter(Boolean).slice(0, 4);
  const photo = await loadPhoto(data.main?.heroImage || data.about?.aboutImage);
  const domain = SITE_URL.replace(/^https?:\/\//, '');

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          background: '#120f16',
          backgroundImage:
            'radial-gradient(circle at 15% 20%, rgba(124,58,237,0.45), transparent 45%), radial-gradient(circle at 90% 90%, rgba(56,189,248,0.25), transparent 40%)',
          color: 'white',
          padding: '64px 72px',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 26, color: '#c4b5fd' }}>
            <div
              style={{
                width: 14,
                height: 14,
                borderRadius: 999,
                background: available ? '#10b981' : '#f59e0b',
                boxShadow: available ? '0 0 0 6px rgba(16,185,129,0.25)' : '0 0 0 6px rgba(245,158,11,0.25)',
              }}
            />
            {status}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: 84, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2 }}>{name}</div>
            <div style={{ fontSize: 40, color: '#a78bfa', marginTop: 14 }}>{available ? `Freelance ${role}` : role}</div>
            {focus.length > 0 && (
              <div style={{ fontSize: 30, color: '#d1d5db', marginTop: 6 }}>{focus.join(' · ')}</div>
            )}
            {chips.length > 0 && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 34, maxWidth: photo ? 640 : 1000 }}>
                {chips.map((c) => (
                  <div
                    key={c}
                    style={{
                      fontSize: 22,
                      padding: '8px 18px',
                      borderRadius: 999,
                      background: 'rgba(255,255,255,0.08)',
                      border: '1px solid rgba(255,255,255,0.15)',
                      color: '#e5e7eb',
                    }}
                  >
                    {c}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div style={{ fontSize: 24, color: '#9ca3af' }}>{domain}</div>
        </div>

        {photo && (
          <div style={{ display: 'flex', alignItems: 'center', marginLeft: 40 }}>
            <img
              src={photo}
              width={340}
              height={340}
              alt=""
              style={{ borderRadius: 999, objectFit: 'cover', border: '8px solid rgba(167,139,250,0.35)' }}
            />
          </div>
        )}
      </div>
    ),
    size
  );
}
