import React, { useState } from 'react';
import { Cpu } from 'lucide-react';
import { SectionHeader } from '../common/SectionHeader';
import { GlassCard } from '../common/GlassCard';
import { AI_NETWORK_NODES } from '../../constants';

export const AiNetworkSection: React.FC = () => {
  const [selectedNodeId, setSelectedNodeId] = useState<string>(AI_NETWORK_NODES[0].id);
  const selectedNode = AI_NETWORK_NODES.find((n) => n.id === selectedNodeId) || AI_NETWORK_NODES[0];

  return (
    <section id="ai-network" className="relative py-28 md:py-40 bg-[#050505] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <SectionHeader
          badge="NEURAL INFRASTRUCTURE"
          title="AUTONOMOUS AGENT SWARM NETWORK"
          subtitle="Inspect PinakXAI's self-assembling cognitive nodes orchestrating zero-latency multi-agent peer validation."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 relative">
            <div className="absolute inset-0 border border-white/5 rounded-3xl pointer-events-none" />

            {AI_NETWORK_NODES.map((node) => {
              const isSelected = selectedNodeId === node.id;
              return (
                <div
                  key={node.id}
                  onClick={() => setSelectedNodeId(node.id)}
                  data-cursor="magnetic"
                  data-cursor-text="INSPECT"
                  className={`glass-card p-6 rounded-2xl cursor-pointer transition-all duration-300 relative border ${
                    isSelected ? 'border-[#00E5FF] shadow-cyan bg-[#151515]' : 'border-white/10 opacity-70 hover:opacity-100'
                  }`}
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="w-10 h-10 rounded-xl glass-panel flex items-center justify-center border border-white/10">
                      <Cpu className="w-5 h-5" style={{ color: node.color }} />
                    </div>
                    <span className="font-mono text-[10px] uppercase font-bold tracking-widest text-[#777777]">
                      {node.category}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-lg text-white mb-2">
                    {node.label}
                  </h3>
                  
                  <div className="font-mono text-xs font-bold" style={{ color: node.color }}>
                    {node.metric}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="lg:col-span-5">
            <GlassCard cursorText="TELEMETRY" className="relative p-8 border border-white/10">
              <div className="flex items-center space-x-3 mb-6">
                <span className="w-3 h-3 rounded-full animate-ping" style={{ backgroundColor: selectedNode.color }} />
                <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#00E5FF]">
                  LIVE NEURAL TELEMETRY
                </span>
              </div>

              <h3 className="text-2xl font-bold font-display text-white mb-3">
                {selectedNode.label}
              </h3>

              <div className="font-mono text-xs font-semibold mb-4" style={{ color: selectedNode.color }}>
                CATEGORY // {selectedNode.category.toUpperCase()}
              </div>

              <p className="text-sm text-[#BBBBBB] leading-relaxed mb-8 font-sans">
                {selectedNode.description}
              </p>

              <div className="grid grid-cols-2 gap-4 border-t border-white/10 pt-6">
                <div className="p-3 rounded-xl bg-white/5">
                  <div className="font-mono text-[10px] text-[#777777] uppercase">PRIMARY METRIC</div>
                  <div className="font-mono text-xs font-bold text-white">{selectedNode.metric}</div>
                </div>

                <div className="p-3 rounded-xl bg-white/5">
                  <div className="font-mono text-[10px] text-[#777777] uppercase">CONSENSUS SLA</div>
                  <div className="font-mono text-xs font-bold text-[#00E5FF]">99.999% Zero Drift</div>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
      </div>
    </section>
  );
};
