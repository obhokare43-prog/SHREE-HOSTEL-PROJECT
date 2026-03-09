import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { apiClient } from '../api/client';

interface AdmissionProps {
  onNavigate: (page: string) => void;
}

const Admission: React.FC<AdmissionProps> = ({ onNavigate }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    mobile: '',
    course: 'Computer Science',
    semester: 1,
    feesPaid: 0,
    totalFees: 50000,
    terms: false
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const val = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;
    setFormData(prev => ({ ...prev, [name]: val }));
    if (error) setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.terms) {
      setError('Please agree to terms');
      return;
    }

    setIsSubmitting(true);
    try {
      await apiClient.post('/students', {
        name: formData.fullName,
        email: formData.email,
        phone: formData.mobile,
        course: formData.course,
        semester: formData.semester,
        fees: {
          paid: formData.feesPaid,
          total: formData.totalFees,
          due: formData.totalFees - formData.feesPaid
        }
      });
      setShowSuccess(true);
    } catch (err: any) {
      setError(err.message || 'Submission failed');
    } finally {
      setIsSubmitting(false);
    }
  };

  const SuccessModal = () => (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
    >
      <motion.div 
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ type: "spring", bounce: 0.3 }}
        className="max-w-md w-full bg-white/95 backdrop-blur-lg p-8 rounded-[2.5rem] shadow-2xl border border-white/30 relative overflow-hidden"
      >
        {/* Background Effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-emerald-500/5"></div>
        
        {/* Close Button */}
        <motion.button
          whileHover={{ scale: 1.1, rotate: 90 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setShowSuccess(false)}
          className="absolute top-6 right-6 w-10 h-10 bg-gradient-to-br from-slate-100 to-slate-200 backdrop-blur-sm border border-slate-200/50 rounded-xl flex items-center justify-center text-slate-600 hover:text-slate-800 transition-all duration-300 z-10"
        >
          <i className="fas fa-times text-lg"></i>
        </motion.button>

        <div className="text-center relative z-10">
          {/* Success Animation */}
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", bounce: 0.5, delay: 0.2 }}
            className="relative mb-6 inline-block"
          >
            <div className="w-24 h-24 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center text-4xl text-white shadow-xl shadow-green-500/30 mx-auto">
              <i className="fas fa-check"></i>
            </div>
            {/* Pulsing Rings */}
            <motion.div 
              animate={{ scale: [1, 1.5, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute inset-0 border-4 border-green-300/30 rounded-full"
            ></motion.div>
          </motion.div>
          
          <motion.h2 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-3xl font-bold text-slate-900 mb-4"
          >
            Application <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-600">Submitted!</span>
          </motion.h2>
          
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-slate-600 mb-6 leading-relaxed"
          >
            Thank you for applying to <span className="font-bold text-slate-900">SHREE HOSTEL</span>. We will contact you shortly regarding your admission.
          </motion.p>
          
          {/* Application Details */}
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mb-8 p-4 bg-gradient-to-r from-slate-50 to-white rounded-2xl border border-slate-100"
          >
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="text-left">
                <p className="text-xs text-slate-500 font-medium">Application ID</p>
                <p className="font-bold text-slate-800">SH-{Date.now().toString().slice(-6)}</p>
              </div>
              <div className="text-left">
                <p className="text-xs text-slate-500 font-medium">Course</p>
                <p className="font-bold text-slate-800">{formData.course}</p>
              </div>
            </div>
            
            {/* Progress Bar */}
            <div className="mb-4">
              <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="h-full bg-gradient-to-r from-green-500 to-emerald-500 rounded-full"
                ></motion.div>
              </div>
              <p className="text-xs text-slate-500 mt-2 font-medium">Processing your application...</p>
            </div>
          </motion.div>
          
          {/* Action Buttons */}
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="space-y-4"
          >
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                setShowSuccess(false);
                setFormData({
                  fullName: '',
                  email: '',
                  mobile: '',
                  course: 'Computer Science',
                  semester: 1,
                  feesPaid: 0,
                  totalFees: 50000,
                  terms: false
                });
              }}
              className="w-full py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-bold rounded-2xl shadow-lg shadow-blue-500/30 hover:shadow-xl transition-all duration-300 group"
            >
              <span className="flex items-center justify-center gap-3">
                <i className="fas fa-edit group-hover:rotate-12 transition-transform"></i>
                Submit Another Application
              </span>
            </motion.button>
            
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onNavigate('home')}
              className="w-full py-4 bg-gradient-to-r from-slate-600 to-slate-700 text-white font-bold rounded-2xl shadow-lg shadow-slate-500/20 hover:shadow-xl transition-all duration-300 group"
            >
              <span className="flex items-center justify-center gap-3">
                <i className="fas fa-home group-hover:scale-110 transition-transform"></i>
                Back to Homepage
              </span>
            </motion.button>
          </motion.div>
          
          <p className="text-xs text-slate-500 mt-6 pt-4 border-t border-slate-100">
            We'll contact you via email within <span className="font-bold text-slate-700">24-48 hours</span>
          </p>
        </div>
      </motion.div>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50/30 relative overflow-hidden">
      {/* Success Modal */}
      <AnimatePresence>
        {showSuccess && <SuccessModal />}
      </AnimatePresence>
      
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          animate={{ 
            y: [0, -20, 0],
            x: [0, 10, 0]
          }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-r from-blue-200/20 to-cyan-200/10 rounded-full blur-3xl"
        ></motion.div>
        <motion.div 
          animate={{ 
            y: [0, 20, 0],
            x: [0, -10, 0]
          }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute bottom-40 -left-40 w-80 h-80 bg-gradient-to-r from-purple-200/20 to-pink-200/10 rounded-full blur-3xl"
        ></motion.div>
        <motion.div 
          animate={{ 
            scale: [1, 1.1, 1],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ duration: 6, repeat: Infinity }}
          className="absolute top-1/3 right-1/4 w-60 h-60 bg-gradient-to-r from-emerald-200/20 to-teal-200/10 rounded-full blur-3xl"
        ></motion.div>
      </div>

      {/* Floating Geometric Elements */}
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute top-20 left-10 w-12 h-12 border-2 border-blue-500/10 rounded-2xl"
      ></motion.div>
      <motion.div 
        animate={{ rotate: -360 }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-40 right-20 w-8 h-8 border-2 border-purple-500/10 rounded-full"
      ></motion.div>
      <motion.div 
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute top-1/2 left-1/4 w-6 h-6 bg-cyan-500/10 rounded-full"
      ></motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Column - Information */}
          <motion.div 
            initial={{ x: -50, opacity: 0 }}
            animate={isVisible ? { x: 0, opacity: 1 } : {}}
            transition={{ duration: 0.8 }}
            className="hidden lg:block"
          >
            <motion.div 
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600/10 to-cyan-600/10 backdrop-blur-sm border border-blue-500/20 rounded-full text-blue-600 text-xs font-bold uppercase tracking-widest mb-8"
            >
              <motion.i 
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="fas fa-door-open"
              ></motion.i>
              <span>Secure Your Spot</span>
            </motion.div>
            
            <motion.h1 
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-5xl font-extrabold text-slate-900 mb-8 leading-tight"
            >
              Begin Your Journey at <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600 bg-[length:200%_200%] animate-gradient">
                SHREE HOSTEL
              </span>
            </motion.h1>
            
            <motion.p 
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-xl text-slate-600 mb-10 leading-relaxed"
            >
              Our admission process is designed to be seamless. Fill out the form to reserve your spot in our vibrant community.
            </motion.p>
            
            <div className="space-y-6">
              {[
                { icon: 'bolt', title: 'Fast Approval', desc: 'Applications processed within 24 hours.', gradient: 'from-blue-500 to-cyan-500', delay: 0.5 },
                { icon: 'shield-alt', title: 'Secure Living', desc: '24/7 CCTV surveillance and warden support.', gradient: 'from-purple-500 to-pink-500', delay: 0.6 },
                { icon: 'wifi', title: 'Free Utilities', desc: 'High-speed Wi-Fi and power backup included.', gradient: 'from-emerald-500 to-teal-500', delay: 0.7 }
              ].map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ x: -30, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: item.delay }}
                  whileHover={{ y: -5, boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)' }}
                  className="group flex items-center space-x-4 p-6 bg-white/80 backdrop-blur-sm rounded-2xl border border-white/30 shadow-lg transition-all duration-300"
                >
                  <motion.div 
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className={`w-14 h-14 bg-gradient-to-br ${item.gradient} text-white rounded-2xl flex items-center justify-center text-2xl shadow-lg`}
                  >
                    <i className={`fas fa-${item.icon}`}></i>
                  </motion.div>
                  <div>
                    <h4 className="font-bold text-slate-800 text-lg">{item.title}</h4>
                    <p className="text-sm text-slate-500">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Column - Form */}
          <motion.div 
            initial={{ x: 50, opacity: 0, scale: 0.95 }}
            animate={isVisible ? { x: 0, opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8 }}
            className="bg-white/90 backdrop-blur-lg p-8 md:p-12 rounded-[3rem] shadow-2xl border border-white/30 relative overflow-hidden"
          >
            {/* Glow Effect */}
            <motion.div 
              animate={{ 
                opacity: [0.3, 0.5, 0.3],
                scale: [1, 1.1, 1]
              }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -inset-0.5 bg-gradient-to-r from-blue-500/10 via-cyan-500/10 to-blue-500/10 rounded-[3rem] blur-xl -z-10"
            ></motion.div>
            
            {/* Animated Background Blobs */}
            <motion.div 
              animate={{ 
                y: [0, -20, 0],
                x: [0, 10, 0]
              }}
              transition={{ duration: 8, repeat: Infinity }}
              className="absolute -top-10 -right-10 w-64 h-64 bg-gradient-to-br from-blue-500/5 to-cyan-500/5 rounded-full blur-3xl"
            ></motion.div>
            <motion.div 
              animate={{ 
                y: [0, 20, 0],
                x: [0, -10, 0]
              }}
              transition={{ duration: 10, repeat: Infinity }}
              className="absolute -bottom-10 -left-10 w-48 h-48 bg-gradient-to-br from-purple-500/5 to-pink-500/5 rounded-full blur-3xl"
            ></motion.div>
            
            <div className="relative z-10 mb-10">
              <div className="flex items-center mb-4">
                <motion.div 
                  whileHover={{ rotate: 15 }}
                  className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center text-white text-2xl mr-4 shadow-lg shadow-blue-500/30"
                >
                  <i className="fas fa-file-alt"></i>
                </motion.div>
                <div>
                  <motion.h2 
                    initial={{ y: -10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="text-3xl font-bold text-slate-900"
                  >
                    New Student Admission
                  </motion.h2>
                  <motion.p 
                    initial={{ y: -10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="text-slate-500 mt-1"
                  >
                    Register a new student
                  </motion.p>
                </div>
              </div>
              
              {/* Progress Indicator */}
              <div className="h-1 bg-slate-100 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: "33%" }}
                  transition={{ duration: 1, delay: 0.5 }}
                  className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full"
                ></motion.div>
              </div>
            </div>

            {/* Error Message */}
            <AnimatePresence>
              {error && (
                <motion.div 
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="mb-6 p-4 bg-gradient-to-r from-red-50/80 to-orange-50/80 backdrop-blur-sm border border-red-200/50 rounded-2xl"
                >
                  <div className="flex items-center gap-3">
                    <motion.div 
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 0.5, repeat: Infinity }}
                      className="w-10 h-10 bg-gradient-to-br from-red-500 to-orange-500 rounded-2xl flex items-center justify-center text-white"
                    >
                      <i className="fas fa-exclamation"></i>
                    </motion.div>
                    <div>
                      <p className="text-red-600 font-bold text-sm">Submission Error</p>
                      <p className="text-red-500 text-sm mt-1">{error}</p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
              {/* Full Name */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  <i className="fas fa-user text-blue-500 mr-2"></i>
                  Full Name *
                </label>
                <motion.input 
                  whileFocus={{ scale: 1.01 }}
                  type="text" 
                  name="fullName"
                  required
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className="w-full px-5 py-4 bg-gradient-to-br from-slate-50 to-white border-2 border-slate-100 rounded-2xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 focus:outline-none transition-all duration-300"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  <i className="fas fa-envelope text-blue-500 mr-2"></i>
                  Email *
                </label>
                <motion.input 
                  whileFocus={{ scale: 1.01 }}
                  type="email" 
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  className="w-full px-5 py-4 bg-gradient-to-br from-slate-50 to-white border-2 border-slate-100 rounded-2xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 focus:outline-none transition-all duration-300"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  <i className="fas fa-phone text-blue-500 mr-2"></i>
                  Phone *
                </label>
                <motion.input 
                  whileFocus={{ scale: 1.01 }}
                  type="tel" 
                  name="mobile"
                  required
                  value={formData.mobile}
                  onChange={handleChange}
                  placeholder="9876543210"
                  maxLength={10}
                  className="w-full px-5 py-4 bg-gradient-to-br from-slate-50 to-white border-2 border-slate-100 rounded-2xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 focus:outline-none transition-all duration-300"
                />
              </div>

              {/* Course Selection */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  <i className="fas fa-book text-blue-500 mr-2"></i>
                  Course
                </label>
                <div className="relative">
                  <select 
                    name="course"
                    value={formData.course}
                    onChange={handleChange}
                    className="w-full px-5 py-4 bg-gradient-to-br from-slate-50 to-white border-2 border-slate-100 rounded-2xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 focus:outline-none transition-all duration-300 appearance-none"
                  >
                    <option value="Computer Science">Computer Science</option>
                    <option value="BCA">BCA</option>
                     <option value="BCS">BCS</option>                     
                     <option value="Electrical Engineering">Electrical Engineering</option>
                    <option value="Mechanical Engineering">Mechanical Engineering</option>
                    <option value="Civil Engineering">Civil Engineering</option>
                    <option value="Business Administration">Business Administration</option>
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
                    <i className="fas fa-chevron-down"></i>
                  </div>
                </div>
              </div>

              {/* Semester Selection */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  <i className="fas fa-layer-group text-blue-500 mr-2"></i>
                  Semester
                </label>
                <div className="relative">
                  <select 
                    name="semester"
                    value={formData.semester}
                    onChange={handleChange}
                    className="w-full px-5 py-4 bg-gradient-to-br from-slate-50 to-white border-2 border-slate-100 rounded-2xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 focus:outline-none transition-all duration-300 appearance-none"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map(sem => (
                      <option key={sem} value={sem}>Semester {sem}</option>
                    ))}
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
                    <i className="fas fa-chevron-down"></i>
                  </div>
                </div>
              </div>

              {/* Fees Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    <i className="fas fa-rupee-sign text-blue-500 mr-2"></i>
                    Fees Paid (₹)
                  </label>
                  <motion.input 
                    whileFocus={{ scale: 1.01 }}
                    type="number" 
                    name="feesPaid"
                    value={formData.feesPaid}
                    onChange={handleChange}
                    min="0"
                    max={formData.totalFees}
                    className="w-full px-5 py-4 bg-gradient-to-br from-slate-50 to-white border-2 border-slate-100 rounded-2xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 focus:outline-none transition-all duration-300"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    <i className="fas fa-rupee-sign text-blue-500 mr-2"></i>
                    Total Fees (₹)
                  </label>
                  <motion.input 
                    whileFocus={{ scale: 1.01 }}
                    type="number" 
                    name="totalFees"
                    value={formData.totalFees}
                    onChange={handleChange}
                    min="0"
                    className="w-full px-5 py-4 bg-gradient-to-br from-slate-50 to-white border-2 border-slate-100 rounded-2xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 focus:outline-none transition-all duration-300"
                  />
                </div>
              </div>

              {/* Terms */}
              <motion.div 
                whileHover={{ scale: 1.01 }}
                className="flex items-start p-4 bg-gradient-to-r from-blue-50/50 to-cyan-50/50 rounded-2xl border border-blue-100"
              >
                <input 
                  type="checkbox" 
                  id="terms" 
                  name="terms"
                  required
                  checked={formData.terms}
                  onChange={handleChange}
                  className="mt-1 h-5 w-5 text-blue-600 border-slate-300 rounded-lg focus:ring-blue-500"
                />
                <label htmlFor="terms" className="ml-3 text-sm text-slate-600">
                  I agree to the <button type="button" onClick={() => onNavigate('facility-rules')} className="text-blue-600 font-bold hover:underline">Hostel Rules & Regulations</button>
                </label>
              </motion.div>

              {/* Submit Button */}
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit" 
                disabled={isSubmitting}
                className="group relative w-full py-5 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-bold rounded-2xl shadow-xl shadow-blue-500/30 hover:shadow-2xl transition-all duration-300 overflow-hidden"
              >
                <motion.div 
                  animate={isSubmitting ? { x: ['-100%', '100%'] } : {}}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                />
                <span className="relative z-10 flex items-center justify-center gap-3">
                  {isSubmitting ? (
                    <>
                      <motion.i 
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="fas fa-spinner"
                      ></motion.i>
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <>
                      <span>Register Student</span>
                      <i className="fas fa-arrow-right group-hover:translate-x-1 transition-transform"></i>
                    </>
                  )}
                </span>
              </motion.button>
            </form>

            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="mt-8 text-center text-sm text-slate-500"
            >
              Already have an account? <button onClick={() => onNavigate('login')} className="text-blue-600 font-bold hover:underline">Sign In</button>
            </motion.p>
          </motion.div>
        </div>
      </div>

      <style jsx>{`
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 3s ease infinite;
        }
      `}</style>
    </div>
  );
};

export default Admission;