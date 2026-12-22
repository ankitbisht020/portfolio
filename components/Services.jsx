import { motion } from 'framer-motion';
import {
    FiArrowRight, FiCheck, FiCode, FiDatabase, FiGlobe, FiLayout, FiPenTool, FiServer, FiShoppingCart, FiSmartphone, FiTool,
} from 'react-icons/fi';
import { HiSparkles } from 'react-icons/hi';
import SectionWrapper from './SectionWrapper';
import { goTo } from '@/lib/scroll';

const ICONS = {
    web: FiLayout,
    api: FiServer,
    ai: HiSparkles,
    site: FiGlobe,
    mobile: FiSmartphone,
    fix: FiTool,
    data: FiDatabase,
    design: FiPenTool,
    shop: FiShoppingCart,
    code: FiCode,
};

const toList = (value) => (Array.isArray(value) ? value : typeof value === 'string' ? [value] : Object.values(value || {}));

// Scrolls to the contact form and picks this service in its "project type" field.
export const requestService = (title) => {
    goTo('contact');
    setTimeout(() => window.dispatchEvent(new CustomEvent('select-service', { detail: title })), 550);
};

const Services = ({ services = [] }) => {
    if (!services.length) return null;
    const columns = services.length % 3 === 0 ? 'md:grid-cols-2 lg:grid-cols-3' : 'md:grid-cols-2 xl:grid-cols-4';

    return (
        <SectionWrapper id="services" className="mx-4 md:mx-0 py-16 md:py-24">
            <h2 className="text-4xl text-center">Services</h2>
            <p className="text-center text-gray-500 dark:text-gray-400 mt-3 max-w-xl mx-auto text-sm md:text-base">
                What I can build for you, from the first idea to launch day.
            </p>

            <div className={`lg:w-5/6 2xl:w-3/4 mx-auto mt-10 grid ${columns} gap-4 md:gap-6`}>
                {services.map((s, i) => {
                    const Icon = ICONS[s.icon] || FiCode;
                    const points = toList(s.points).filter(Boolean);
                    return (
                        <motion.article
                            key={`${s.title}-${i}`}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-40px' }}
                            transition={{ duration: 0.45, delay: (i % 4) * 0.08 }}
                            className="group flex flex-col bg-white dark:bg-grey-800 rounded-2xl p-6 border border-transparent hover:border-violet-300 dark:hover:border-violet-800 hover:-translate-y-1 hover:shadow-xl hover:shadow-violet-900/5 transition-all duration-300"
                        >
                            <span className="grid place-items-center h-12 w-12 rounded-xl bg-violet-50 dark:bg-violet-900/30 text-violet-600 dark:text-violet-400 group-hover:bg-violet-600 group-hover:text-white transition-colors">
                                <Icon size={22} />
                            </span>
                            <h3 className="mt-5 text-lg font-semibold">{s.title}</h3>
                            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">{s.desc}</p>

                            {points.length > 0 && (
                                <ul className="mt-4 space-y-2 text-sm text-gray-700 dark:text-gray-300">
                                    {points.map((p) => (
                                        <li key={p} className="flex gap-2">
                                            <FiCheck className="mt-0.5 shrink-0 text-emerald-500" />
                                            <span>{p}</span>
                                        </li>
                                    ))}
                                </ul>
                            )}

                            <div className="mt-auto pt-6 flex items-center justify-between gap-3">
                                {s.price ? (
                                    <p className="text-sm">
                                        <span className="text-gray-500 dark:text-gray-400">From </span>
                                        <span className="font-semibold">{s.price}</span>
                                    </p>
                                ) : <span />}
                                <button
                                    type="button"
                                    onClick={() => requestService(s.title)}
                                    className="group/btn flex items-center gap-1 text-sm font-medium text-violet-700 dark:text-violet-400 hover:text-violet-900 dark:hover:text-violet-300"
                                >
                                    Get a quote
                                    <FiArrowRight className="group-hover/btn:translate-x-0.5 transition-transform" />
                                </button>
                            </div>
                        </motion.article>
                    );
                })}
            </div>
        </SectionWrapper>
    );
};

export default Services;
