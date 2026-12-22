'use client';
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { SEASONS, detectSeason } from '@/lib/season';

const SNOW_KEY = 'snow-preference';

const SeasonContext = createContext({
    season: null,
    config: null,
    snow: false,
    setSnow: () => {},
    toggleSnow: () => {},
});

export const useSeason = () => useContext(SeasonContext);

// Works out the season on the visitor's own clock and remembers whether they
// switched the snow off. Outside a season the snow can still be turned on
// (terminal: "snow"), but only for the current visit.
// initialSeason comes from the server so the greeting and hat render without a flash;
// the visitor's own date then corrects it if their time zone disagrees.
export const SeasonProvider = ({ initialSeason = null, children }) => {
    const [season, setSeason] = useState(initialSeason);
    const [snow, setSnowState] = useState(false);

    useEffect(() => {
        const current = detectSeason();
        setSeason(current);
        if (!current) return;
        let stored = null;
        try {
            stored = localStorage.getItem(SNOW_KEY);
        } catch {}
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        setSnowState(stored ? stored === 'on' : !reducedMotion);
    }, []);

    const setSnow = useCallback(
        (on) => {
            setSnowState(on);
            if (!season) return;
            try {
                localStorage.setItem(SNOW_KEY, on ? 'on' : 'off');
            } catch {}
        },
        [season]
    );

    const toggleSnow = useCallback(() => setSnow(!snow), [setSnow, snow]);

    const value = useMemo(
        () => ({ season, config: season ? SEASONS[season] : null, snow, setSnow, toggleSnow }),
        [season, snow, setSnow, toggleSnow]
    );

    return <SeasonContext.Provider value={value}>{children}</SeasonContext.Provider>;
};
