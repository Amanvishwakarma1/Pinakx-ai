import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X, ExternalLink } from 'lucide-react';
import { PORTFOLIO_PROJECTS } from '../../constants';
import type { Project } from '../../types';
import { SectionHeader } from '../common/SectionHeader';
import { MagneticButton } from '../common/MagneticButton';

const CATEGORIES = ['ALL', 'Autonomous Agents', 'Generative AI', 'Computer Vision', 'Neural Compute'];

export const PortfolioSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = activeCategory === 'ALL'
    ? PORTFOLIO_PROJECTS
    : PORTFOLIO_PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section id="portfolio" className="relative py-28 md:py-40 bg-[#050505] bg-grid-pattern bg-noise overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <SectionHeader
          badge="PORTFOLIO & CASE STUDIES"
          title="FRONTIER DEPLOYMENTS"
          subtitle="Explore selected production deployments of Pinakx AI cognitive platforms across global enterprise systems."
        />

        <div className="flex flex-wrap items-center justify-center gap-3 mb-16">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                data-cursor="magnetic"
                className={`px-5 py-2.5 rounded-full font-mono text-xs uppercase tracking-wider transition-all duration-300 ${
                  isActive
                    ? 'bg-[#ff3b30] text-white font-bold shadow-neon border border-[#ff3b30]'
                    : 'glass-panel text-[#8e8e93] hover:text-white hover:border-white/20'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                onClick={() => setSelectedProject(project)}
                data-cursor="explore"
                data-cursor-text="INSPECT"
                className="glass-card rounded-3xl overflow-hidden cursor-pointer group flex flex-col justify-between"
              >
                <div className="relative aspect-[16/11] overflow-hidden rounded-2xl mb-6 border border-white/10">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0d] via-transparent to-transparent opacity-80" />

                  <span className="absolute top-4 right-4 px-3 py-1 rounded-full text-[10px] font-mono bg-black/60 backdrop-blur-md text-white border border-white/10">
                    {project.year}
                  </span>

                  <span className="absolute bottom-4 left-4 px-3 py-1 rounded-full text-xs font-mono font-bold bg-[#ff3b30]/90 text-white shadow-neon">
                    {project.metric}
                  </span>
                </div>

                <div>
                  <div className="font-mono text-xs text-[#00f0ff] uppercase tracking-widest mb-1">
                    {project.category}
                  </div>
                  <h3 className="text-2xl font-bold font-display text-white mb-2 group-hover:text-[#ff3b30] transition-colors flex items-center justify-between">
                    <span>{project.title}</span>
                    <ArrowUpRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300 text-[#ff3b30]" />
                  </h3>
                  <p className="text-xs text-[#8e8e93] leading-relaxed font-sans line-clamp-2 mb-4">
                    {project.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 pt-4 border-t border-white/10">
                  {project.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="text-[10px] font-mono text-[#55555c]">
                      #{tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[9999] bg-black/80 backdrop-blur-xl flex items-center justify-center p-6"
          >
            <motion.div
              initial={{ scale: 0.9, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 30 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card max-w-3xl w-full rounded-3xl p-8 max-h-[90vh] overflow-y-auto relative border border-white/20"
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-6 right-6 w-10 h-10 rounded-full glass-panel flex items-center justify-center text-white hover:text-[#ff3b30] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="aspect-video rounded-2xl overflow-hidden mb-6 border border-white/10">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex justify-between items-start mb-4">
                <div>
                  <span className="font-mono text-xs text-[#00f0ff] uppercase tracking-wider">
                    {selectedProject.category} // {selectedProject.year}
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-bold font-display text-white mt-1">
                    {selectedProject.title}
                  </h2>
                </div>
                <span className="px-4 py-2 rounded-full font-mono text-sm font-bold bg-[#ff3b30] text-white">
                  {selectedProject.metric}
                </span>
              </div>

              <p className="text-base text-[#8e8e93] leading-relaxed mb-6 font-sans">
                {selectedProject.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-8">
                {selectedProject.tags.map((tag, idx) => (
                  <span key={idx} className="px-3 py-1 rounded-full text-xs font-mono glass-panel text-white">
                    #{tag}
                  </span>
                ))}
              </div>

              <div className="flex justify-end space-x-4 border-t border-white/10 pt-6">
                <MagneticButton
                  size="md"
                  variant="primary"
                  onClick={() => setSelectedProject(null)}
                  icon={<ExternalLink className="w-4 h-4" />}
                >
                  Request Case Study
                </MagneticButton>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
