import { motion } from 'framer-motion';
import SectionWrapper from './SectionWrapper';

// Literal class names so Tailwind keeps them in the build.
const COLUMNS = { 2: 'lg:grid-cols-2', 3: 'lg:grid-cols-3', 4: 'lg:grid-cols-4', 5: 'lg:grid-cols-5' };

const Process = ({ steps = [] }) => {
    if (!steps.length) return null;
    const columns = COLUMNS[steps.length];
    const inset = `${50 / steps.length}%`;

    return (
        <SectionWrapper id="process" className="mx-4 md:mx-0 py-16 md:py-24">
            <h2 className="text-4xl text-center">How I work</h2>
            <p className="text-center text-gray-500 dark:text-gray-400 mt-3 max-w-xl mx-auto text-sm md:text-base">
                A simple process that keeps you in the loop from first call to launch.
            </p>

            <div className="relative lg:w-5/6 2xl:w-3/4 mx-auto mt-12">
                {columns && (
                    <div
                        aria-hidden="true"
                        className="hidden lg:block absolute top-6 h-px bg-gradient-to-r from-violet-200 via-violet-400 to-violet-200 dark:from-violet-900 dark:via-violet-700 dark:to-violet-900"
                        style={{ left: inset, right: inset }}
                    />
                )}
                <ol className={`relative grid sm:grid-cols-2 ${columns || 'lg:grid-cols-4'} gap-8`}>
                    {steps.map((s, i) => (
                        <motion.li
                            key={`${s.title}-${i}`}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-40px' }}
                            transition={{ duration: 0.4, delay: i * 0.1 }}
                            className="text-center"
                        >
                            <span className="mx-auto grid place-items-center h-12 w-12 rounded-full bg-violet-600 text-white font-semibold tabular-nums shadow-lg shadow-violet-600/30 ring-8 ring-gray-50 dark:ring-grey-900">
                                {String(i + 1).padStart(2, '0')}
                            </span>
                            <h3 className="mt-4 font-semibold">{s.title}</h3>
                            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400 max-w-[17rem] mx-auto">{s.desc}</p>
                        </motion.li>
                    ))}
                </ol>
            </div>
        </SectionWrapper>
    );
};

export default Process;
