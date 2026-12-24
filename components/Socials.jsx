import { FiArrowUpRight } from 'react-icons/fi';
import { socialIcon } from '@/lib/socialIcons';
import { socialName } from '@/lib/site';

// Hover colour per network. A brand layer fades in behind the icon, so even the
// Instagram gradient cross-fades smoothly. Literal class strings so Tailwind keeps them.
const BRAND = {
    FaLinkedin: { bg: 'bg-[#0A66C2]' },
    FaLinkedinIn: { bg: 'bg-[#0A66C2]' },
    FaGithub: { bg: 'bg-[#24292f] dark:bg-white', text: 'dark:hover:text-black dark:focus-visible:text-black' },
    FaInstagram: { bg: 'bg-gradient-to-tr from-[#feda75] via-[#d62976] to-[#4f5bd5]' },
    FaTwitter: { bg: 'bg-[#1DA1F2]' },
    FaXTwitter: { bg: 'bg-black dark:bg-white', text: 'dark:hover:text-black dark:focus-visible:text-black' },
    FaYoutube: { bg: 'bg-[#FF0000]' },
    FaMedium: { bg: 'bg-black dark:bg-white', text: 'dark:hover:text-black dark:focus-visible:text-black' },
    FaDev: { bg: 'bg-black dark:bg-white', text: 'dark:hover:text-black dark:focus-visible:text-black' },
    FaFacebook: { bg: 'bg-[#1877F2]' },
    FaDiscord: { bg: 'bg-[#5865F2]' },
    FaTelegram: { bg: 'bg-[#26A5E4]' },
    FaWhatsapp: { bg: 'bg-[#25D366]' },
    FaStackOverflow: { bg: 'bg-[#F48024]' },
    FaBehance: { bg: 'bg-[#1769FF]' },
    FaDribbble: { bg: 'bg-[#EA4C89]' },
};
const FALLBACK = { bg: 'bg-violet-600' };

// Desktop-only rail of social links. Each one is a small frosted circle that
// slides open on hover (or keyboard focus) to show the network's name.
const Socials = ({ socials }) => {
    if (!socials.length) return null;

    return (
        <nav aria-label="Social links" className="fixed bottom-6 left-6 2xl:bottom-10 2xl:left-10 z-20 hidden lg:flex flex-col items-start gap-3">
            <span aria-hidden="true" className="ml-[21.5px] w-px h-16 bg-gradient-to-b from-transparent to-gray-300 dark:to-white/15" />
            {socials.map((s) => {
                const Icon = socialIcon(s.icon);
                const name = socialName(s.icon);
                const brand = BRAND[s.icon] || FALLBACK;
                return (
                    <a
                        key={s.link}
                        href={s.link}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${name} (opens in a new tab)`}
                        className={`group relative isolate flex items-center h-11 max-w-[2.75rem] hover:max-w-[13rem] focus-visible:max-w-[13rem] overflow-hidden rounded-full backdrop-blur-md text-gray-700 dark:text-gray-200 shadow-sm hover:shadow-lg hover:text-white focus-visible:text-white outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-grey-900 transition-[max-width,color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${brand.text || ''}`}
                    >
                        {/* Resting look and brand colour are both layers inside the clipped pill, so the
                            colour covers the whole shape with no outline showing through at the edge. */}
                        <span aria-hidden="true" className="absolute inset-0 -z-10 rounded-full border border-gray-200/80 dark:border-white/10 bg-white/80 dark:bg-grey-800/80" />
                        <span aria-hidden="true" className={`absolute inset-0 -z-10 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300 ${brand.bg}`} />
                        <span className="relative grid place-items-center h-full w-11 shrink-0">
                            <Icon size={18} className="transition-transform duration-300 group-hover:scale-110" />
                        </span>
                        <span className="relative flex items-center gap-1 pr-4 whitespace-nowrap text-sm font-medium opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0 transition-[opacity,transform] duration-300 delay-75">
                            {name}
                            <FiArrowUpRight className="opacity-80" />
                        </span>
                    </a>
                );
            })}
        </nav>
    );
};

export default Socials;
