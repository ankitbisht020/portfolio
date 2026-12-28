// Seasonal decorations turn on and off by date, so nothing has to be removed by hand.
//   Christmas: Dec 15 – Dec 25  (snow, Santa hat, festive greeting)
//   New Year:  Dec 26 – Jan 6   (snow, New Year greeting)
// Preview any season locally with ?season=christmas, ?season=newyear or ?season=off.
// Set NEXT_PUBLIC_SEASON=off in Vercel to switch decorations off completely.

export const SEASONS = {
  christmas: { greeting: 'Merry Christmas', emoji: '🎄', hat: true },
  newyear: { greeting: 'Happy New Year', emoji: '🎉', hat: false },
};

export const seasonFor = (date = new Date()) => {
  const month = date.getMonth();
  const day = date.getDate();
  if (month === 11 && day >= 26) return 'newyear';
  if (month === 11 && day >= 15) return 'christmas';
  if (month === 0 && day <= 6) return 'newyear';
  return null;
};

// Client-only: reads the visitor's local date and the ?season= preview override.
export const detectSeason = () => {
  if (process.env.NEXT_PUBLIC_SEASON === 'off') return null;
  const preview = new URLSearchParams(window.location.search).get('season');
  if (preview === 'off') return null;
  if (preview && SEASONS[preview]) return preview;
  return seasonFor();
};
