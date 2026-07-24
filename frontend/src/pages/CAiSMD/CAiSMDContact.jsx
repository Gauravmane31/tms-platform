import React, { useState } from 'react';
import { motion } from 'framer-motion';
import api from '../../api/client';

export default function CAiSMDContact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);
    try {
      await api.post('/contact/', formData);
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
    } catch (err) {
      setStatus({ type: 'error', message: err.message || 'Failed to send message. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <div className="bg-slate-900 py-16 px-6 text-center border-b-[8px] border-amber-500">
        <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-2">Contact Organizers</h1>
        <p className="text-amber-500 font-bold uppercase tracking-widest text-sm">Venue: University of Buea Center for Drug Discovery</p>
      </div>

      <div className="py-24 px-6 sm:px-12 bg-slate-50 min-h-[60vh]">
        <div className="max-w-2xl mx-auto bg-white p-10 rounded-[2rem] shadow-xl border border-slate-100">
          
          {status === 'success' && (
            <div className="mb-6 p-4 rounded-xl font-bold bg-green-100 text-green-800 text-center">
              Message sent successfully! The organizers will get back to you soon.
            </div>
          )}
          {status?.type === 'error' && (
            <div className="mb-6 p-4 rounded-xl font-bold bg-red-100 text-red-800 text-center">
              {status.message}
            </div>
          )}

          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Email address <span className="text-red-500">*</span></label>
              <input required type="email" name="email" value={formData.email} onChange={handleChange} className="w-full border border-slate-200 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 bg-slate-50" />
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Full Name <span className="text-red-500">*</span></label>
              <input required type="text" name="name" value={formData.name} onChange={handleChange} className="w-full border border-slate-200 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 bg-slate-50" />
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Feedback/Questions <span className="text-red-500">*</span></label>
              <textarea required rows="5" name="message" value={formData.message} onChange={handleChange} className="w-full border border-slate-200 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 bg-slate-50"></textarea>
            </div>

            <button type="submit" disabled={loading} className="bg-blue-600 text-white font-bold px-10 py-4 rounded-xl shadow-md hover:bg-blue-500 transition-colors w-full md:w-auto disabled:opacity-50">
              {loading ? 'Submitting...' : 'Submit'}
            </button>
          </form>
        </div>
      </div>
    </motion.div>
  );
}
