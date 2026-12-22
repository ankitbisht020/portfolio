import Image from 'next/image';
import { motion } from 'framer-motion';
import { FiExternalLink } from 'react-icons/fi';
import SectionWrapper from './SectionWrapper';
import { hasLink } from '@/lib/site';

const initials = (name = '') => name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join('');

// Only shown once real testimonials are added to Firebase (see UPGRADE.md).
// One or two cards stay centred instead of leaving empty grid columns.
const layout = (count) => {
    if (count === 1) return 'max-w-xl';
    if (count === 2 || count === 4) return 'max-w-4xl md:grid-cols-2';
    return 'lg:w-5/6 2xl:w-3/4 md:grid-cols-2 xl:grid-cols-3';
};

const Testimonials = ({ testimonials = [] }) => {
    if (!testimonials.length) return null;

    return (
        <SectionWrapper id="testimonials" className="mx-4 md:mx-0 py-16 md:py-24">
            <h2 className="text-4xl text-center">What clients say</h2>
            <p className="text-center text-gray-500 dark:text-gray-400 mt-3 max-w-xl mx-auto text-sm md:text-base">
                Feedback from people I have built things with.
            </p>

            <div className={`${layout(testimonials.length)} mx-auto mt-10 grid gap-4 md:gap-6`}>
                {testimonials.map((t, i) => (
                    <motion.figure
                        key={`${t.name}-${i}`}
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-40px' }}
                        transition={{ duration: 0.45, delay: (i % 3) * 0.08 }}
                        className="flex flex-col bg-white dark:bg-grey-800 rounded-2xl p-6"
                    >
                        <span aria-hidden="true" className="text-5xl leading-none font-serif text-violet-300 dark:text-violet-700">&ldquo;</span>
                        <blockquote className="mt-1 text-sm md:text-base text-gray-700 dark:text-gray-300">{t.quote}</blockquote>
                        <figcaption className="mt-auto pt-6 flex items-center gap-3">
                            {hasLink(t.image) ? (
                                <Image unoptimized src={t.image} alt="" width={44} height={44} className="h-11 w-11 rounded-full object-cover" />
                            ) : (
                                <span className="grid place-items-center h-11 w-11 rounded-full bg-violet-100 dark:bg-violet-900/40 text-violet-700 dark:text-violet-300 font-semibold text-sm">
                                    {initials(t.name)}
                                </span>
                            )}
                            <div className="min-w-0">
                                <p className="font-medium truncate">{t.name}</p>
                                {t.role && <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{t.role}</p>}
                            </div>
                            {hasLink(t.link) && (
                                <a href={t.link} target="_blank" rel="noreferrer" aria-label={`${t.name}'s profile`} className="ml-auto p-2 rounded-full text-gray-400 hover:text-violet-600 hover:bg-gray-100 dark:hover:bg-grey-900 transition-colors">
                                    <FiExternalLink />
                                </a>
                            )}
                        </figcaption>
                    </motion.figure>
                ))}
            </div>
        </SectionWrapper>
    );
};

export default Testimonials;
