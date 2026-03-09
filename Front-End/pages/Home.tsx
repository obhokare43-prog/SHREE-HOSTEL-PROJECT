import React from 'react';
import { motion } from 'framer-motion';
import ThreeBackground from '../components/ThreeBackground';
import { Project, Post } from '../types';

interface HomeProps {
  onNavigate: (page: string) => void;
  projects: Project[];
  posts: Post[];
}

const Home: React.FC<HomeProps> = ({ onNavigate, projects, posts }) => {
  const fallbackImage = 'https://via.placeholder.com/600x400?text=No+Image';

  return (
    <div className="relative overflow-hidden">
      {/* ===== HERO SECTION ===== */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-950 pt-24 pb-28 md:pt-36 md:pb-44">
        {/* Animated Gradient Orbs */}
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-gradient-to-r from-blue-600/20 via-cyan-600/20 to-indigo-600/20 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute top-1/3 -right-40 w-[600px] h-[600px] bg-gradient-to-r from-purple-600/20 to-pink-600/20 rounded-full blur-3xl animate-pulse-slower"></div>
        <div className="absolute bottom-20 left-20 w-64 h-64 bg-gradient-to-r from-amber-500/10 to-orange-500/10 rounded-full blur-3xl animate-float"></div>

        {/* Optional 3D Background */}
        <ThreeBackground />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-extrabold text-white tracking-tight mb-6 leading-tight"
          >
            Smart Hostel Management <br />
            <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-indigo-400 bg-clip-text text-transparent">
              Built for the Future
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-2xl mx-auto text-lg text-slate-300 mb-12 leading-relaxed"
          >
            Experience the future of residential management. Streamline admissions,
            track attendance, and manage finances with SHREE HOSTEL's integrated digital ecosystem.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button
              onClick={() => onNavigate('admission')}
              className="group relative px-10 py-4 rounded-xl font-semibold text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 shadow-2xl shadow-blue-500/30 hover:shadow-3xl hover:shadow-blue-500/50 transition-all duration-300 hover:-translate-y-1 overflow-hidden"
            >
              <span className="relative z-10">Apply Now</span>
              <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
            </button>

            <button
              onClick={() => onNavigate('projects')}
              className="group relative px-10 py-4 rounded-xl font-semibold text-slate-200 bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 hover:-translate-y-1 transition-all duration-300 overflow-hidden"
            >
              <span className="relative z-10">Latest Updates</span>
              <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
            </button>
          </motion.div>

          {/* Feature Icons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="mt-20 flex flex-wrap justify-center gap-10 text-slate-400"
          >
            <div className="flex flex-col items-center gap-2 group">
              <div className="p-4 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 group-hover:border-blue-500/50 group-hover:shadow-lg group-hover:shadow-blue-500/20 transition-all">
                <i className="fas fa-shield-alt text-3xl text-blue-400"></i>
              </div>
              <span className="text-xs font-medium text-slate-500">Secure</span>
            </div>
            <div className="flex flex-col items-center gap-2 group">
              <div className="p-4 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 group-hover:border-amber-500/50 group-hover:shadow-lg group-hover:shadow-amber-500/20 transition-all">
                <i className="fas fa-utensils text-3xl text-amber-400"></i>
              </div>
              <span className="text-xs font-medium text-slate-500">Dining</span>
            </div>
            <div className="flex flex-col items-center gap-2 group">
              <div className="p-4 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 group-hover:border-cyan-500/50 group-hover:shadow-lg group-hover:shadow-cyan-500/20 transition-all">
                <i className="fas fa-wifi text-3xl text-cyan-400"></i>
              </div>
              <span className="text-xs font-medium text-slate-500">WiFi</span>
            </div>
            <div className="flex flex-col items-center gap-2 group">
              <div className="p-4 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 group-hover:border-purple-500/50 group-hover:shadow-lg group-hover:shadow-purple-500/20 transition-all">
                <i className="fas fa-bolt text-3xl text-purple-400"></i>
              </div>
              <span className="text-xs font-medium text-slate-500">24/7 Power</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===== FEATURED PROJECTS (UPDATES) ===== */}
      <section className="py-20 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-slate-900 mb-2 bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
                Management Suite Updates
              </h2>
              <p className="text-slate-600">Powerful tools designed for organized Indian hostel administration.</p>
            </motion.div>

            <motion.button
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              onClick={() => onNavigate('projects')}
              className="text-blue-600 font-semibold hover:underline hidden sm:block"
            >
              All Updates <i className="fas fa-arrow-right ml-2 text-xs"></i>
            </motion.button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {projects.slice(0, 3).map((project, idx) => {
              const imageSrc = project.imageUrl || fallbackImage;

              return (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -8 }}
                  className="group relative bg-white/80 backdrop-blur-sm rounded-3xl overflow-hidden border border-slate-200 shadow-lg hover:shadow-2xl transition-all duration-500"
                >
                  {/* Image */}
                  <div className="relative h-48 overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"></div>
                    <img
                      src={imageSrc}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      onError={(e) => (e.target as HTMLImageElement).src = fallbackImage}
                    />
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-slate-800 mb-2 group-hover:text-blue-600 transition-colors">
                      {project.title || `Project ${idx + 1}`}
                    </h3>
                    <p className="text-slate-600 text-sm mb-4 line-clamp-2">
                      {project.description || 'No description available.'}
                    </p>

                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r from-green-100 to-emerald-100 text-green-800 border border-green-200">
                        Stable Release
                      </span>

                      <button
                        onClick={() => onNavigate('projects')}
                        className="text-blue-600 font-medium hover:text-blue-700 flex items-center gap-1 group/btn"
                      >
                        <span>View</span>
                        <i className="fas fa-chevron-right text-xs group-hover/btn:translate-x-1 transition-transform"></i>
                      </button>
                    </div>
                  </div>

                  {/* Glow effect on hover */}
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500/20 via-cyan-500/20 to-indigo-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== CANTEEN PREVIEW SECTION ===== */}
      <section className="py-20 bg-gradient-to-b from-white via-blue-50/30 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            className="text-center mb-20"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-full text-sm font-semibold mb-6 shadow-lg shadow-amber-500/25">
              <i className="fas fa-utensils text-xs"></i>
              <span>Premium Dining Experience</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                Canteen & Dining
              </span>
            </h2>

            <p className="text-slate-600 max-w-2xl mx-auto text-lg leading-relaxed">
              Experience culinary excellence with our hygienic, nutritious meals served in a modern, vibrant atmosphere.
            </p>
          </motion.div>

          {/* Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Card 1 - Healthy Meals */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, scale: 1.02 }}
              onClick={() => onNavigate('canteen')}
              className="group relative cursor-pointer"
            >
              {/* Glow background */}
              <div className="absolute inset-0 bg-gradient-to-br from-amber-500/20 via-orange-500/20 to-transparent rounded-[2.5rem] blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              <div className="relative bg-white/80 backdrop-blur-sm p-8 rounded-[2.5rem] border border-amber-100/50 shadow-xl group-hover:shadow-2xl group-hover:border-amber-200 transition-all duration-500 overflow-hidden">
                {/* Decorative blobs */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-amber-500/10 to-transparent rounded-full -mr-16 -mt-16"></div>

                <div className="flex flex-col md:flex-row gap-8 items-center">
                  {/* Image */}
                  <div className="w-full md:w-48 h-48 rounded-2xl overflow-hidden relative flex-shrink-0 shadow-lg">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent z-10"></div>
                    <img
                      src="https://images.unsplash.com/photo-1547573854-74d2a71d0826?auto=format&fit=crop&q=80&w=800"
                      alt="Healthy Meals"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute top-4 left-4 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-semibold text-amber-700 z-20 shadow">
                      <i className="fas fa-leaf mr-1"></i> Fresh Ingredients
                    </div>
                  </div>

                  {/* Text */}
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-2 h-2 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full"></div>
                      <span className="text-xs font-semibold text-amber-600 uppercase tracking-wider">Hygienic Kitchen</span>
                    </div>

                    <h3 className="text-2xl font-bold text-slate-900 mb-4 leading-tight group-hover:text-amber-700 transition-colors">
                      Nutritious Daily Meals
                      <span className="ml-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                        <i className="fas fa-arrow-right text-amber-500 text-sm"></i>
                      </span>
                    </h3>

                    <p className="text-slate-600 text-sm mb-6 leading-relaxed">
                      Our ISO-certified kitchen serves affordable student meals prepared with fresh, locally sourced ingredients following strict hygiene standards.
                    </p>

                    <div className="flex flex-wrap gap-3 mb-6">
                      <span className="px-3 py-1.5 bg-amber-100 text-amber-700 rounded-full text-xs font-medium flex items-center gap-1">
                        <i className="fas fa-clock"></i> 7:30 AM - 9:30 PM
                      </span>
                      <span className="px-3 py-1.5 bg-orange-100 text-orange-700 rounded-full text-xs font-medium flex items-center gap-1">
                        <i className="fas fa-rupee-sign"></i> Affordable
                      </span>
                      <span className="px-3 py-1.5 bg-amber-50 text-amber-800 rounded-full text-xs font-medium flex items-center gap-1">
                        <i className="fas fa-seedling"></i> Veg & Special
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-sm text-slate-500">SHREE CANTEEN • View Full Menu</span>
                      <div className="text-amber-500 group-hover:translate-x-2 transition-transform">
                        <i className="fas fa-external-link-alt"></i>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Decorative corners */}
                <div className="absolute top-6 right-6 w-6 h-6 border-t-2 border-r-2 border-amber-200 rounded-tr-[2.5rem] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute bottom-6 left-6 w-6 h-6 border-b-2 border-l-2 border-amber-200 rounded-bl-[2.5rem] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
            </motion.div>

            {/* Card 2 - Dining Area */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, scale: 1.02 }}
              onClick={() => onNavigate('canteen')}
              className="group relative cursor-pointer"
            >
              {/* Glow background */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-indigo-500/20 to-transparent rounded-[2.5rem] blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              <div className="relative bg-white/80 backdrop-blur-sm p-8 rounded-[2.5rem] border border-blue-100/50 shadow-xl group-hover:shadow-2xl group-hover:border-blue-200 transition-all duration-500 overflow-hidden">
                {/* Decorative blobs */}
                <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-blue-500/10 to-transparent rounded-full -ml-16 -mt-16"></div>

                <div className="flex flex-col md:flex-row gap-8 items-center">
                  {/* Image (order swapped on desktop) */}
                  <div className="w-full md:w-48 h-48 rounded-2xl overflow-hidden relative flex-shrink-0 order-2 md:order-1 shadow-lg">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent z-10"></div>
                    <img
                      src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800"
                      alt="Dining Interior"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute top-4 right-4 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-semibold text-blue-700 z-20 shadow">
                      <i className="fas fa-wifi mr-1"></i> Free WiFi
                    </div>
                  </div>

                  {/* Text */}
                  <div className="flex-1 order-1 md:order-2">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full"></div>
                      <span className="text-xs font-semibold text-blue-600 uppercase tracking-wider">Modern Interior</span>
                    </div>

                    <h3 className="text-2xl font-bold text-slate-900 mb-4 leading-tight group-hover:text-blue-700 transition-colors">
                      Spacious Dining Area
                      <span className="ml-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                        <i className="fas fa-arrow-right text-blue-500 text-sm"></i>
                      </span>
                    </h3>

                    <p className="text-slate-600 text-sm mb-6 leading-relaxed">
                      Dine in our well-ventilated, naturally lit space designed for comfort and community interaction, perfect for studying and socializing.
                    </p>

                    <div className="flex flex-wrap gap-3 mb-6">
                      <span className="px-3 py-1.5 bg-blue-100 text-blue-700 rounded-full text-xs font-medium flex items-center gap-1">
                        <i className="fas fa-users"></i> 200+ Seating
                      </span>
                      <span className="px-3 py-1.5 bg-indigo-100 text-indigo-700 rounded-full text-xs font-medium flex items-center gap-1">
                        <i className="fas fa-tv"></i> Entertainment
                      </span>
                      <span className="px-3 py-1.5 bg-blue-50 text-blue-800 rounded-full text-xs font-medium flex items-center gap-1">
                        <i className="fas fa-snowflake"></i> Air Conditioned
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-sm text-slate-500">SHREE CANTEEN • Explore Facilities</span>
                      <div className="text-blue-500 group-hover:translate-x-2 transition-transform">
                        <i className="fas fa-external-link-alt"></i>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Decorative corners */}
                <div className="absolute top-6 left-6 w-6 h-6 border-t-2 border-l-2 border-blue-200 rounded-tl-[2.5rem] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute bottom-6 right-6 w-6 h-6 border-b-2 border-r-2 border-blue-200 rounded-br-[2.5rem] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
            </motion.div>
          </div>

          {/* Stats */}
          <motion.div
            className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            viewport={{ once: true }}
          >
            {[
              { label: "Daily Meals", value: "1500+", icon: "fa-utensils", color: "amber" },
              { label: "Food Varieties", value: "50+", icon: "fa-pizza-slice", color: "orange" },
              { label: "Happy Students", value: "98%", icon: "fa-smile", color: "blue" },
              { label: "Hygiene Rating", value: "5.0", icon: "fa-star", color: "indigo" }
            ].map((stat, idx) => (
              <div
                key={idx}
                className="group bg-white/70 backdrop-blur-sm p-6 rounded-2xl border border-slate-100 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className={`w-12 h-12 bg-gradient-to-br from-${stat.color}-500 to-${stat.color}-600 rounded-xl flex items-center justify-center text-white text-xl mb-4 group-hover:scale-110 transition-transform`}>
                  <i className={`fas ${stat.icon}`}></i>
                </div>
                <div className="text-3xl font-bold text-slate-900 mb-1">{stat.value}</div>
                <div className="text-sm text-slate-600">{stat.label}</div>
              </div>
            ))}
          </motion.div>

          {/* CTA Button */}
          <motion.div
            className="mt-16 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            viewport={{ once: true }}
          >
            <button
              onClick={() => onNavigate('canteen')}
              className="group relative px-12 py-4 rounded-xl font-bold text-white bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 shadow-2xl shadow-amber-500/30 hover:shadow-3xl hover:shadow-amber-500/50 hover:-translate-y-1 transition-all duration-500 overflow-hidden"
            >
              <span className="relative z-10">View Complete Canteen Details</span>
              <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
              <i className="fas fa-arrow-right ml-3 group-hover:translate-x-2 transition-transform"></i>
            </button>
          </motion.div>
        </div>
      </section>

      {/* ===== FINAL CTA SECTION ===== */}
      <section className="py-20 px-4 relative overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-900 to-purple-900">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-full blur-3xl animate-float-slow"></div>
          <div className="absolute top-1/3 -left-40 w-80 h-80 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full blur-3xl animate-float-slow-delayed"></div>
          <div className="absolute bottom-40 right-1/3 w-60 h-60 bg-gradient-to-r from-amber-500/20 to-orange-500/20 rounded-full blur-3xl animate-float"></div>
        </div>

        <motion.div
          className="max-w-5xl mx-auto bg-white/10 backdrop-blur-xl rounded-[3rem] p-8 md:p-16 text-center relative overflow-hidden border border-white/20 shadow-2xl"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.01 }}
        >
          {/* Animated Border Glow */}
          <div className="absolute inset-0 rounded-[3rem] border-2 border-transparent animate-border-glow"></div>

          {/* Floating Particles */}
          <div className="absolute top-8 right-8 w-4 h-4 border border-white/30 rounded-full animate-spin-slow"></div>
          <div className="absolute bottom-8 left-8 w-3 h-3 border border-white/30 rounded-full animate-spin-slow-reverse"></div>

          {/* Modern Grid Pattern */}
          <div className="absolute inset-0 opacity-[0.05]">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `linear-gradient(to right, #fff 1px, transparent 1px),
                                 linear-gradient(to bottom, #fff 1px, transparent 1px)`,
                backgroundSize: '50px 50px',
              }}
            ></div>
          </div>

          <div className="relative z-10">
            {/* Animated Badge */}
            <motion.div
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-full text-sm font-semibold mb-8 shadow-lg shadow-blue-500/25"
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <i className="fas fa-star text-xs animate-pulse"></i>
              <span>Premium Student Living</span>
            </motion.div>

            <motion.h2
              className="text-3xl md:text-5xl font-bold mb-6 text-white"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              Experience{' '}
              <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent animate-gradient">
                Better Living
              </span>
            </motion.h2>

            <motion.p
              className="text-gray-200 mb-10 text-lg max-w-2xl mx-auto leading-relaxed"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
            >
              Join the SHREE HOSTEL family today. Digital management, premium facilities, and a vibrant student
              community await you.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
            >
              <button
                onClick={() => onNavigate('admission')}
                className="group relative px-12 py-4 bg-gradient-to-r from-blue-600 via-cyan-600 to-blue-600 text-white rounded-xl font-bold shadow-2xl shadow-blue-500/30 hover:shadow-3xl hover:shadow-blue-500/50 hover:-translate-y-1 transition-all duration-300 overflow-hidden"
              >
                {/* Shimmer Effect */}
                <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>

                <span className="relative z-10 flex items-center justify-center">
                  <i className="fas fa-graduation-cap mr-3 group-hover:rotate-12 transition-transform duration-300"></i>
                  Apply for Admission
                  <i className="fas fa-arrow-right ml-3 group-hover:translate-x-2 transition-transform duration-300"></i>
                </span>
              </button>
            </motion.div>

            {/* Social Proof */}
            <motion.div
              className="mt-12 flex flex-wrap justify-center gap-8 text-sm text-gray-300"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span>500+ Happy Students</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
                <span>24/7 Support</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
                <span>Digital Management</span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* ===== GLOBAL ANIMATION STYLES ===== */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes float-slow {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          33% { transform: translateY(-15px) translateX(10px); }
          66% { transform: translateY(10px) translateX(-10px); }
        }
        @keyframes float-slow-delayed {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          33% { transform: translateY(10px) translateX(-15px); }
          66% { transform: translateY(-10px) translateX(15px); }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes spin-slow-reverse {
          from { transform: rotate(0deg); }
          to { transform: rotate(-360deg); }
        }
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        @keyframes border-glow {
          0%, 100% { 
            border-color: transparent;
            box-shadow: 0 0 20px transparent;
          }
          50% { 
            border-color: rgba(59, 130, 246, 0.3);
            box-shadow: 0 0 30px rgba(59, 130, 246, 0.3);
          }
        }
        @keyframes pulse-slow {
          0%, 100% { transform: scale(1); opacity: 0.2; }
          50% { transform: scale(1.1); opacity: 0.3; }
        }
        @keyframes pulse-slower {
          0%, 100% { transform: scale(1); opacity: 0.15; }
          50% { transform: scale(1.2); opacity: 0.25; }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .animate-float-slow {
          animation: float-slow 15s ease-in-out infinite;
        }
        .animate-float-slow-delayed {
          animation: float-slow-delayed 20s ease-in-out infinite;
        }
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
        .animate-spin-slow-reverse {
          animation: spin-slow-reverse 25s linear infinite;
        }
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 3s ease infinite;
        }
        .animate-border-glow {
          animation: border-glow 3s ease-in-out infinite;
        }
        .animate-pulse-slow {
          animation: pulse-slow 8s ease-in-out infinite;
        }
        .animate-pulse-slower {
          animation: pulse-slower 12s ease-in-out infinite;
        }
      `}
      </style>
    </div>
  );
};

export default Home;