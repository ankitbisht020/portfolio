import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const sectionVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.6, ease: 'easeInOut' } }
};

const SectionWrapper = ({ children, id, className }) => {

    const [ref, inView] = useInView({
        // Fire once the section's top is on screen. A share of the section's own height
        // is never reached on small phones when the section is very tall (Projects).
        threshold: 0,
        rootMargin: '0px 0px -15% 0px',
        triggerOnce: true
    });

    return (
        <motion.section
            ref={ref}
            variants={sectionVariants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            id={id}
            className={className}
        >
            {children}
        </motion.section>
    )
}

export default SectionWrapper;
