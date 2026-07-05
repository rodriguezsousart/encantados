import { motion } from 'framer-motion';

const PageContainer = ({ children, className = '' }) => (
  <motion.div
    initial={{ opacity: 0, y: 8 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -8 }}
    transition={{ duration: 0.25 }}
    className={`p-4 pb-28 max-w-2xl mx-auto ${className}`}
  >
    {children}
  </motion.div>
);

export default PageContainer;
