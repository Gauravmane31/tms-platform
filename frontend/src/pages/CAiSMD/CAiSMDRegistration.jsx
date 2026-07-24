import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import api from '../../api/client';

export default function CAiSMDRegistration() {
  const [formData, setFormData] = useState({
    first_name: '', last_name: '', email: '', position: '', affiliation: '',
    country: 'India', gender: 'Prefer Not to Say', attendance: 'Online', comments: ''
  });
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [statusMsg, setStatusMsg] = useState({ type: '', text: '' });
  const fileInputRef = useRef(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatusMsg({ type: '', text: '' });

    const submission = new FormData();
    Object.keys(formData).forEach(key => {
      submission.append(key, formData[key]);
    });
    if (file) {
      submission.append('abstract_upload', file);
    }

    try {
      const response = await api.post('/caismd/register/', submission, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      setStatusMsg({ type: 'success', text: response.data.message || 'Registration successful!' });
      setFormData({
        first_name: '', last_name: '', email: '', position: '', affiliation: '',
        country: 'India', gender: 'Prefer Not to Say', attendance: 'Online', comments: ''
      });
      setFile(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
    } catch (error) {
      setStatusMsg({ type: 'error', text: error.message || 'An error occurred during registration.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <div className="bg-slate-900 py-12 px-6 text-center border-b-[8px] border-amber-500">
        <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-2">Registration Form</h1>
        <p className="text-slate-300 uppercase tracking-widest text-sm font-bold">Free Online Workshop on Secondary Metabolite Discovery</p>
        <p className="text-slate-400 text-sm mt-3">Venue: University of Buea Center for Drug Discovery | 27 - 29 Feb, 2024</p>
      </div>
      
      <div className="py-16 px-4 bg-slate-50 min-h-screen">
        <div className="max-w-3xl mx-auto bg-white p-8 md:p-12 rounded-[2rem] shadow-xl border border-slate-100">
          
          {statusMsg.text && (
            <div className={`mb-6 p-4 rounded-xl font-bold ${statusMsg.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
              {statusMsg.text}
            </div>
          )}

          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">First name <span className="text-red-500">*</span></label>
                <input required name="first_name" value={formData.first_name} onChange={handleChange} type="text" className="w-full border border-slate-200 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500" />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Last name <span className="text-red-500">*</span></label>
                <input required name="last_name" value={formData.last_name} onChange={handleChange} type="text" className="w-full border border-slate-200 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Email <span className="text-red-500">*</span></label>
              <input required name="email" value={formData.email} onChange={handleChange} type="email" className="w-full border border-slate-200 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500" />
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Position <span className="text-red-500">*</span></label>
              <input required name="position" value={formData.position} onChange={handleChange} type="text" className="w-full border border-slate-200 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500" />
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Affiliation <span className="text-red-500">*</span></label>
              <input required name="affiliation" value={formData.affiliation} onChange={handleChange} type="text" className="w-full border border-slate-200 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500" />
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Country <span className="text-red-500">*</span></label>
              <select name="country" value={formData.country} onChange={handleChange} className="w-full border border-slate-200 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white">
                <option value="Afghanistan">Afghanistan</option>
                <option value="India">India</option>
                <option value="Cameroon">Cameroon</option>
                <option value="Others">Others</option>
              </select>
            </div>

            <hr className="my-8 border-slate-100" />

            <div className="space-y-4">
               <div>
                 <label className="block text-sm font-bold text-slate-700 mb-2">What is your gender? <span className="text-red-500">*</span></label>
                 <div className="flex items-center gap-6">
                    {['Female', 'Male', 'Non-Binary', 'Prefer Not to Say'].map((gen) => (
                      <label key={gen} className="flex items-center gap-2">
                        <input type="radio" name="gender" value={gen} checked={formData.gender === gen} onChange={handleChange} />
                        <span>{gen}</span>
                      </label>
                    ))}
                 </div>
               </div>
               
               <div>
                 <label className="block text-sm font-bold text-slate-700 mb-2">Preferred attendance: Online or In-person? <span className="text-red-500">*</span></label>
                 <div className="flex items-center gap-6">
                    {['Online', 'In-person'].map((att) => (
                      <label key={att} className="flex items-center gap-2">
                        <input type="radio" name="attendance" value={att} checked={formData.attendance === att} onChange={handleChange} /> 
                        <span>{att}</span>
                      </label>
                    ))}
                 </div>
               </div>
            </div>

            <hr className="my-8 border-slate-100" />

            <div className="space-y-6">
               <h3 className="font-bold text-lg text-blue-900 border-b pb-2">Other Information</h3>
               <div>
                 <a href="#" className="text-emerald-600 font-bold underline text-sm">Template for Abstract</a>
               </div>
               <div>
                 <label className="block text-sm font-bold text-slate-700 mb-2">Upload Abstract/Poster Here</label>
                 <div className="relative border-2 border-dashed border-slate-300 rounded-2xl p-6 text-center bg-slate-50 hover:bg-slate-100 transition-colors">
                     <input type="file" ref={fileInputRef} onChange={handleFileChange} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" accept=".docx,.pdf" />
                     <p className="text-slate-500 font-medium">
                       {file ? file.name : <span>Drag and drop files here or <span className="border px-3 py-1 rounded bg-white font-bold ml-2">Browse</span></span>}
                     </p>
                 </div>
                 <p className="text-xs text-slate-400 mt-2">Formats: .docx, .pdf</p>
               </div>
               
               <div className="flex items-start gap-3">
                 <input type="checkbox" required className="mt-1" />
                 <p className="text-sm text-slate-500">Please note, if attending the workshop in person, participants are responsible for covering any additional expenses, such as food, accommodation, and travel.</p>
               </div>

               <div>
                 <label className="block text-sm font-bold text-slate-700 mb-2">Comments</label>
                 <textarea name="comments" value={formData.comments} onChange={handleChange} rows="4" className="w-full border border-slate-200 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500" placeholder="Enter any comments you may have..."></textarea>
               </div>
            </div>

            <div className="mt-8">
              <button disabled={loading} type="submit" className="bg-gradient-to-r from-blue-600 to-blue-500 text-white font-bold px-10 py-4 mr-4 rounded-xl shadow-lg hover:shadow-xl hover:from-blue-500 hover:to-blue-400 disabled:opacity-50 transition-all w-full md:w-auto">
                {loading ? 'Submitting...' : 'Register Now'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </motion.div>
  );
}
