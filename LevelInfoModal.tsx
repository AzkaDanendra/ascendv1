
import React from 'react';
import { X, Award } from 'lucide-react';
import { LEVELS } from './constants';
import LevelBadge from './LevelBadge';

interface LevelInfoModalProps {
  onClose: () => void;
}

const LevelInfoModal: React.FC<LevelInfoModalProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
      <div className="glass w-full max-w-2xl rounded-[2.5rem] p-8 relative overflow-y-auto max-h-[90vh]">
        <button onClick={onClose} className="absolute top-6 right-6 text-slate-500"><X size={24} /></button>
        <h2 className="text-2xl font-black italic mb-8">RANK DIRECTORY</h2>
        <div className="space-y-4">
          {[...LEVELS].reverse().map((level) => (
            <div key={level.rank} className="flex items-start gap-5 p-5 rounded-[1.5rem] bg-white/5 border border-white/5">
              <LevelBadge rank={level.rank} size="md" />
              <div>
                <h3 className="font-black text-lg uppercase">{level.label} ({level.threshold}%)</h3>
                <p className="text-sm text-slate-400 italic">"{level.description}"</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LevelInfoModal;
