import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Trash2, X } from 'lucide-react';
import { FlowerSpecies, Habit } from '../types/garden';
import { FLOWER_SPECIES, SPECIES_LIST } from '../utils/gardenLogic';

interface HabitManagerModalProps {
  isOpen: boolean;
  habits: Habit[];
  userName: string;
  isNight: boolean;
  onClose: () => void;
  onAddHabit: (name: string, species: FlowerSpecies) => void;
  onRemoveHabit: (id: string) => void;
  onUpdateUserName: (name: string) => void;
}

export const HabitManagerModal: React.FC<HabitManagerModalProps> = ({
  isOpen,
  habits,
  userName,
  isNight,
  onClose,
  onAddHabit,
  onRemoveHabit,
  onUpdateUserName,
}) => {
  const [name, setName] = useState('');
  const [selectedSpecies, setSelectedSpecies] = useState<FlowerSpecies>('wild-tulip');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;
    onAddHabit(trimmed, selectedSpecies);
    setName('');
    const currentIndex = SPECIES_LIST.findIndex((s) => s.id === selectedSpecies);
    const nextSpecies = SPECIES_LIST[(currentIndex + 1) % SPECIES_LIST.length];
    setSelectedSpecies(nextSpecies.id);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="manage-garden-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#080E1E]/65 backdrop-blur-xs"
          />

          {/* Modal / Bottom Sheet */}
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className={`relative z-10 flex max-h-[88vh] w-full max-w-lg flex-col overflow-hidden rounded-t-3xl border shadow-2xl sm:rounded-3xl ${
              isNight
                ? 'border-[#33466E] bg-[#14203B] text-[#F4EFE6]'
                : 'border-[#E8DEC8] bg-[#FDF8F2] text-[#2B3B2D]'
            }`}
          >
            {/* Mobile drag handle */}
            <div
              className={`mx-auto mt-3 h-1.5 w-10 rounded-full sm:hidden ${
                isNight ? 'bg-[#364970]' : 'bg-[#DED3C1]'
              }`}
            />

            {/* Header */}
            <div
              className={`flex items-center justify-between border-b px-6 py-4 ${
                isNight ? 'border-[#27385C]' : 'border-[#EDE3D5]'
              }`}
            >
              <div>
                <h2
                  id="manage-garden-title"
                  className={`font-display text-xl font-bold ${
                    isNight ? 'text-[#FAF4E8]' : 'text-[#293B2C]'
                  }`}
                >
                  Tend your garden
                </h2>
                <p
                  className={`text-sm ${
                    isNight ? 'text-[#B8C4D9]' : 'text-[#5E6E5E]'
                  }`}
                >
                  Plant a glowing habit seed or clear space in the bed.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close habit manager"
                className={`flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B9E78] ${
                  isNight
                    ? 'text-[#B8C4D9] hover:bg-[#223257] hover:text-[#FAF4E8]'
                    : 'text-[#5E6E5E] hover:bg-[#F3E9DC] hover:text-[#293B2C]'
                }`}
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Body */}
            <div className="space-y-6 overflow-y-auto px-6 py-5">
              {/* Personalize Visitor Name */}
              <div>
                <label
                  htmlFor="garden-visitor-name"
                  className={`mb-1.5 block text-sm font-semibold ${
                    isNight ? 'text-[#E5DEC9]' : 'text-[#3B4C3C]'
                  }`}
                >
                  Your name
                </label>
                <input
                  id="garden-visitor-name"
                  type="text"
                  value={userName === 'Buddy' ? '' : userName}
                  onChange={(e) => onUpdateUserName(e.target.value)}
                  placeholder="Buddy"
                  maxLength={32}
                  className={`min-h-[44px] w-full rounded-xl border px-4 py-2.5 text-sm focus:border-[#6B9E78] focus:outline-none focus:ring-2 focus:ring-[#6B9E78]/30 ${
                    isNight
                      ? 'border-[#33466E] bg-[#0F1930] text-[#FAF4E8] placeholder:text-[#7E8EAC]'
                      : 'border-[#DFD3C2] bg-white text-[#293B2C] placeholder:text-[#96A095]'
                  }`}
                />
              </div>

              {/* Add Habit Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="new-habit-name"
                    className={`mb-1.5 block text-sm font-semibold ${
                      isNight ? 'text-[#E5DEC9]' : 'text-[#3B4C3C]'
                    }`}
                  >
                    New daily habit
                  </label>
                  <input
                    id="new-habit-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Read 15 pages before sleep"
                    maxLength={48}
                    className={`min-h-[44px] w-full rounded-xl border px-4 py-2.5 text-sm focus:border-[#6B9E78] focus:outline-none focus:ring-2 focus:ring-[#6B9E78]/30 ${
                      isNight
                        ? 'border-[#33466E] bg-[#0F1930] text-[#FAF4E8] placeholder:text-[#7E8EAC]'
                        : 'border-[#DFD3C2] bg-white text-[#293B2C] placeholder:text-[#96A095]'
                    }`}
                  />
                </div>

                <div>
                  <span
                    className={`mb-2 block text-sm font-semibold ${
                      isNight ? 'text-[#E5DEC9]' : 'text-[#3B4C3C]'
                    }`}
                  >
                    Choose its flower
                  </span>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {SPECIES_LIST.map((sp) => {
                      const active = selectedSpecies === sp.id;
                      return (
                        <button
                          key={sp.id}
                          type="button"
                          onClick={() => setSelectedSpecies(sp.id)}
                          className={`flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border px-2.5 py-2 text-left text-xs font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B9E78] ${
                            isNight
                              ? active
                                ? 'border-[#6AB381] bg-[#1E3A36] text-[#ECFDF5]'
                                : 'border-[#2D3F64] bg-[#192847] text-[#C8D3E5] hover:border-[#496191]'
                              : active
                                ? 'border-[#5E9C6B] bg-[#EEF6EE] text-[#24432A]'
                                : 'border-[#EAE0D2] bg-white/80 text-[#505E50] hover:border-[#D4C7B4]'
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className="h-3.5 w-3.5 shrink-0 rounded-full border border-white/20"
                            style={{
                              backgroundColor: sp.petalPrimary,
                              boxShadow: isNight
                                ? `0 0 8px ${sp.glowColor}`
                                : undefined,
                            }}
                          />
                          <span className="truncate">{sp.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={!name.trim()}
                  className="flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#5E9C6B] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#4F8A5B] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5E9C6B] focus-visible:ring-offset-2"
                >
                  <Plus className="h-4 w-4" />
                  <span>Plant habit seed</span>
                </button>
              </form>

              {/* Divider */}
              <div
                className={`border-t ${
                  isNight ? 'border-[#27385C]' : 'border-[#EDE3D5]'
                }`}
              />

              {/* Existing Habits List */}
              <div className="space-y-2.5">
                <h3
                  className={`font-display text-sm font-bold ${
                    isNight ? 'text-[#E5DEC9]' : 'text-[#3B4C3C]'
                  }`}
                >
                  Growing in your bed ({habits.length})
                </h3>
                {habits.length === 0 ? (
                  <p
                    className={`py-4 text-center text-sm ${
                      isNight ? 'text-[#9BA8C2]' : 'text-[#6B7A6B]'
                    }`}
                  >
                    No plants yet. Add your first habit above.
                  </p>
                ) : (
                  <ul
                    className={`divide-y rounded-2xl border ${
                      isNight
                        ? 'divide-[#27385C] border-[#2D3F64] bg-[#101A32]'
                        : 'divide-[#EFE7DA] border-[#EAE0D2] bg-white/85'
                    }`}
                  >
                    {habits.map((h) => {
                      const sp = FLOWER_SPECIES[h.species];
                      return (
                        <li
                          key={h.id}
                          className="flex items-center justify-between gap-3 px-4 py-2.5"
                        >
                          <div className="min-w-0 flex-1">
                            <p
                              className={`truncate text-sm font-semibold ${
                                isNight ? 'text-[#FAF4E8]' : 'text-[#293B2C]'
                              }`}
                            >
                              {h.name}
                            </p>
                            <p
                              className={`text-xs ${
                                isNight ? 'text-[#9BA8C2]' : 'text-[#6B7A6B]'
                              }`}
                            >
                              {sp.label}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemoveHabit(h.id)}
                            aria-label={`Remove ${h.name}`}
                            className={`flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5737E] ${
                              isNight
                                ? 'text-[#B8A5AC] hover:bg-[#3A2431] hover:text-[#FCA5A5]'
                                : 'text-[#8A6D67] hover:bg-[#FCECEE] hover:text-[#B44A54]'
                            }`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
