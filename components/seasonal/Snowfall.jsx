'use client';
import { useEffect, useRef } from 'react';
import { useTheme } from 'next-themes';
import { useSeason } from './SeasonProvider';

// Light snowfall drawn on one canvas behind the page content. It pauses in
// background tabs, softens once the visitor scrolls past the hero, and is off
// for people who ask their device for reduced motion unless they turn it on.
const Snowfall = () => {
    const { snow } = useSeason();
    const { resolvedTheme } = useTheme();
    const canvasRef = useRef(null);
    const colorRef = useRef('255, 255, 255');

    useEffect(() => {
        colorRef.current = resolvedTheme === 'dark' ? '255, 255, 255' : '129, 140, 248';
    }, [resolvedTheme]);

    useEffect(() => {
        if (!snow) return;
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        let width = 0;
        let height = 0;
        let flakes = [];
        let frame = 0;
        let last = performance.now();

        const makeFlake = (anywhere) => ({
            x: Math.random() * width,
            y: anywhere ? Math.random() * height : -10,
            r: 1 + Math.random() * 2.6,
            speed: 18 + Math.random() * 42, // px per second
            sway: 8 + Math.random() * 22,
            phase: Math.random() * Math.PI * 2,
            alpha: 0.35 + Math.random() * 0.55,
        });

        const resize = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = width * dpr;
            canvas.height = height * dpr;
            canvas.style.width = `${width}px`;
            canvas.style.height = `${height}px`;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            const count = Math.max(24, Math.min(90, Math.round(width / 18)));
            flakes = Array.from({ length: count }, (_, i) => flakes[i] || makeFlake(true));
        };

        const draw = (now) => {
            const dt = Math.min((now - last) / 1000, 0.05);
            last = now;
            ctx.clearRect(0, 0, width, height);
            const color = colorRef.current;
            for (const f of flakes) {
                f.phase += dt * 0.8;
                f.y += f.speed * dt;
                f.x += Math.sin(f.phase) * f.sway * dt;
                if (f.y > height + 10) Object.assign(f, makeFlake(false));
                if (f.x > width + 10) f.x = -10;
                if (f.x < -10) f.x = width + 10;
                ctx.beginPath();
                ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${color}, ${f.alpha})`;
                ctx.fill();
            }
            frame = requestAnimationFrame(draw);
        };

        const onVisibility = () => {
            cancelAnimationFrame(frame);
            if (!document.hidden) {
                last = performance.now();
                frame = requestAnimationFrame(draw);
            }
        };

        const onScroll = () => {
            canvas.style.opacity = window.scrollY > window.innerHeight * 0.8 ? '0.7' : '1';
        };

        resize();
        onScroll();
        frame = requestAnimationFrame(draw);
        window.addEventListener('resize', resize);
        window.addEventListener('scroll', onScroll, { passive: true });
        document.addEventListener('visibilitychange', onVisibility);
        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener('resize', resize);
            window.removeEventListener('scroll', onScroll);
            document.removeEventListener('visibilitychange', onVisibility);
        };
    }, [snow]);

    if (!snow) return null;

    // z-[-5]: above the hero background image (-z-10) but behind all content,
    // so flakes fall in the gaps and never over text, cards or form fields.
    return (
        <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="fixed inset-0 z-[-5] pointer-events-none transition-opacity duration-700 motion-safe:animate-fade-in"
        />
    );
};

export default Snowfall;
