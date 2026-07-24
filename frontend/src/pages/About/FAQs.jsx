import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import api from '../../api/client';

const AccordionItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border hover:border-amber-400 border-slate-200 rounded-xl mb-4 bg-white shadow-sm overflow-hidden transition-colors duration-300">
      <button 
        onClick={() => setIsOpen(!isOpen)} 
        className="w-full flex justify-between items-center p-6 text-left focus:outline-none"
        aria-expanded={isOpen}
      >
        <span className={`text-lg font-bold ${isOpen ? 'text-amber-600' : 'text-slate-800'}`}>
          {question}
        </span>
        <motion.div animate={{ rotate: isOpen ? 180 : 0 }} className="text-slate-400 ml-4 flex-shrink-0">
          <ChevronDown size={24} />
        </motion.div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }} 
            animate={{ height: "auto", opacity: 1 }} 
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 pt-2 border-t border-slate-50 text-slate-600 text-lg leading-relaxed bg-slate-50/50">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function FAQs() {
  const [faqs, setFaqs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchFaqs = async () => {
      try {
        const response = await api.get('/faqs/');
        const data = response.data.results || response.data;
        setFaqs(data);
      } catch (err) {
        setError('Failed to load FAQs. Please try again later.');
      } finally {
        setLoading(false);
      }
    };
    fetchFaqs();
  }, []);

  return (
    <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      {/* Hero Section */}
      <div className="bg-slate-900 py-20 px-6 sm:px-12 text-center relative">
        <h1 className="text-4xl md:text-5xl font-extrabold text-amber-500 drop-shadow-md relative z-10">Frequently Asked Questions</h1>
        <p className="text-slate-300 mt-6 text-xl max-w-2xl mx-auto relative z-10">
          Find answers to common queries about BharatYuva, our upcoming workshops, and long-term initiatives.
        </p>
      </div>

      {/* Accordion Container */}
      <div className="py-24 px-6 bg-slate-50 min-h-screen">
        <div className="max-w-3xl mx-auto">
          {loading ? (
             <div className="text-center py-20 text-slate-500 font-medium">Loading FAQs...</div>
          ) : error ? (
             <div className="text-center py-20 text-red-500 font-bold bg-red-50 rounded-2xl">{error}</div>
          ) : faqs.length === 0 ? (
             <div className="text-center py-20 text-slate-500 font-medium">No FAQs listed at the moment.</div>
          ) : (
            faqs.map((item, idx) => (
              <AccordionItem key={item.id || idx} question={item.question} answer={item.answer} />
            ))
          )}
          <div className="text-center mt-12 text-slate-500">
            <p>Still have questions? Feel free to <a href="/caismd/contact" className="text-amber-600 font-bold hover:underline">contact us</a>.</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
