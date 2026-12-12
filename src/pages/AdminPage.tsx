import React from 'react';
import { Zap } from 'lucide-react';

export default function AdminPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <div className="flex items-center gap-2 text-xs font-semibold text-[#1ce0bd] uppercase tracking-wider mb-2">
          <Zap size={14} className="stroke-[2.5]" />
          <span>Administração · acesso ao painel</span>
        </div>
        <h1 className="text-2xl font-bold font-heading text-white tracking-tight">
          Administrador
        </h1>
        <p className="text-sm text-[#7a93b0] mt-1">
          Área dedicada à gestão e acesso ao painel de administração.
        </p>
      </div>

      {/* Main Content Card (without tables) */}
      <div className="bg-[#0b131e]/90 border border-[#1a2838] rounded-xl min-h-[560px] shadow-2xl backdrop-blur-sm p-6" />
    </div>
  );
}
