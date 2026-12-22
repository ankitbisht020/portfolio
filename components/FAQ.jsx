import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiMessageCircle, FiPlus } from 'react-icons/fi';
import { HiSparkles } from 'react-icons/hi';
import SectionWrapper from './SectionWrapper';
import { goTo } from '@/lib/scroll';

const FAQ = ({ faq = [], aiEnabled = false }) => {
    const [open, setOpen] = useState(0);
    const items = faq
        .map((f) => ({ q: f.q || f.question, a: f.a || f.answer }))
        .filter((f) => f.q && f.a);

    if (!items.length) return null;

    return (
        <SectionWrapper id="faq" className="mx-4 md:mx-0 py-16 md:py-24">
            <div className="lg:w-5/6 2xl:w-3/4 mx-auto grid lg:grid-cols-[1fr_1.7fr] gap-8 lg:gap-16 items-start">
                <div className="text-center lg:text-left lg:sticky lg:top-28">
                    <h2 className="text-4xl">FAQ</h2>
                    <p className="text-gray-500 dark:text-gray-400 mt-3 text-sm md:text-base max-w-md mx-auto lg:mx-0">
                        Answers to what clients usually ask before we start working together.
                    </p>
                    <div className="flex flex-wrap justify-center lg:justify-start gap-3 mt-6">
                        <button
                            type="button"
                            onClick={() => goTo('contact')}
                            className="flex items-center gap-2 text-sm py-2 px-4 rounded-md bg-violet-600 hover:bg-violet-700 dark:bg-violet-700 dark:hover:bg-violet-800 text-white transition-colors"
                        >
                            <FiMessageCircle /> Ask me directly
                        </button>
                        {aiEnabled && (
                            <button
                                type="button"
                                onClick={() => window.dispatchEvent(new Event('open-ask-ai'))}
                                className="flex items-center gap-2 text-sm py-2 px-4 rounded-md border border-violet-600 text-violet-700 dark:text-violet-400 hover:bg-violet-50 dark:hover:bg-violet-900/20 transition-colors"
                            >
                                <HiSparkles /> Ask the AI assistant
                            </button>
                        )}
                    </div>
                </div>

                <ul className="bg-white dark:bg-grey-800 rounded-2xl px-5 md:px-7 divide-y divide-gray-100 dark:divide-grey-900">
                    {items.map((item, i) => {
                        const isOpen = open === i;
                        return (
                            <li key={item.q}>
                                <h3>
                                    <button
                                        type="button"
                                        id={`faq-q-${i}`}
                                        aria-expanded={isOpen}
                                        aria-controls={`faq-a-${i}`}
                                        onClick={() => setOpen(isOpen ? -1 : i)}
                                        className="w-full flex items-center justify-between gap-4 py-5 text-left font-medium hover:text-violet-700 dark:hover:text-violet-400 transition-colors"
                                    >
                                        {item.q}
                                        <FiPlus className={`shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-45 text-violet-600' : 'text-gray-400'}`} />
                                    </button>
                                </h3>
                                <AnimatePresence initial={false}>
                                    {isOpen && (
                                        <motion.div
                                            id={`faq-a-${i}`}
                                            role="region"
                                            aria-labelledby={`faq-q-${i}`}
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: 'auto', opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.25, ease: 'easeOut' }}
                                            className="overflow-hidden"
                                        >
                                            <p className="pb-5 text-sm md:text-base text-gray-600 dark:text-gray-300">{item.a}</p>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </SectionWrapper>
    );
};

export default FAQ;
