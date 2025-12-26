import React, { useState } from 'react';
import { 
  Zap, 
  Wand2, 
  BookOpen, 
  Plus, 
  X, 
  Sparkles,
  Trash2,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

export const SpellsSection = ({ 
  spells = [], 
  spellSlots = [], 
  characterStats, 
  proficiencyBonus = 0, 
  onUpdateSlot,
  onAddSpell,
  onDeleteSpell,
  onUpdateCharacter,
  onTogglePrepared
}: any) => {
  
  const [isAdding, setIsAdding] = useState(false);
  const [expandedSpellId, setExpandedSpellId] = useState<number | null>(null); // Estado para expandir
  const [newSpell, setNewSpell] = useState({ 
    name: '', description: '', level: 0, school: 'Evocação', prepared: false 
  });

  if (!characterStats) {
    return (
      <div className="flex items-center justify-center p-12 border border-dashed border-primary/20 rounded-lg">
        <div className="text-center animate-pulse text-primary/40">
          <Wand2 className="w-8 h-8 mx-auto mb-2" />
          <p className="text-xs uppercase tracking-widest">Invocando Grimório...</p>
        </div>
      </div>
    );
  }

  const fullSpellSlots = Array.from({ length: 9 }, (_, i) => {
    const level = i + 1;
    const slotsArray = Array.isArray(spellSlots) ? spellSlots : [];
    const existingSlot = slotsArray.find((s: any) => s.level === level);
    return existingSlot || { level: level, total: 0 };
  });

  const castingAbility = characterStats.spell_casting_ability || 'intelligence';
  const attributeValue = characterStats[castingAbility] || 10;
  const spellMod = Math.floor((attributeValue - 10) / 2);
  const spellSaveDC = 8 + (proficiencyBonus || 0) + spellMod;
  const spellAttackBonus = (proficiencyBonus || 0) + spellMod;

  const handleAddSpell = () => {
    if (!newSpell.name) return;
    onAddSpell(newSpell);
    setNewSpell({ name: '', description: '', level: 0, school: 'Evocação', prepared: false });
    setIsAdding(false);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700 pb-20">
      
      {/* HEADER: STATS MÁGICOS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-black/40 p-4 border border-primary/20 rounded flex flex-col items-center">
          <span className="text-[10px] uppercase text-muted-foreground mb-1">Atributo</span>
          <select 
            value={castingAbility}
            onChange={(e) => onUpdateCharacter({ spell_casting_ability: e.target.value })}
            className="bg-transparent text-primary font-bold uppercase outline-none cursor-pointer hover:text-white"
          >
            <option value="intelligence" className="bg-neutral-900">INT</option>
            <option value="wisdom" className="bg-neutral-900">SAB</option>
            <option value="charisma" className="bg-neutral-900">CAR</option>
          </select>
        </div>

        <div className="bg-black/40 p-4 border border-primary/20 rounded text-center">
          <span className="text-[10px] uppercase text-muted-foreground mb-1 block">CD Resistência</span>
          <span className="text-2xl font-bold text-primary font-serif">{spellSaveDC}</span>
        </div>

        <div className="bg-black/40 p-4 border border-primary/20 rounded text-center">
          <span className="text-[10px] uppercase text-muted-foreground mb-1 block">Bônus Ataque</span>
          <span className="text-2xl font-bold text-primary font-serif">+{spellAttackBonus}</span>
        </div>
      </div>

      {/* SLOTS DE MAGIA */}
      <div className="space-y-4">
        <h3 className="text-[10px] text-muted-foreground uppercase tracking-[0.2em] flex items-center gap-2 font-bold">
          <Zap className="w-3.5 h-3.5 text-primary" /> Espaços de Magia
        </h3>
        
        <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-3">
          {fullSpellSlots.map((slot) => (
            <div key={slot.level} className="bg-black/60 border border-primary/10 p-2 text-center rounded hover:border-primary/40 transition-all">
              <p className="text-[10px] text-primary/60 mb-2 font-bold">{slot.level}º NV</p>
              <div className="flex items-center justify-between bg-white/5 rounded px-1 py-1">
                <button onClick={() => onUpdateSlot(slot.level, { delta: -1 })} className="text-primary hover:text-red-500 font-bold px-1">-</button>
                <span className="text-sm font-bold">{slot.total}</span>
                <button onClick={() => onUpdateSlot(slot.level, { delta: 1 })} className="text-primary hover:text-green-500 font-bold px-1">+</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* GRIMÓRIO */}
      <div className="space-y-4">
        <div className="flex justify-between items-center border-b border-primary/10 pb-2">
          <h3 className="text-[10px] text-muted-foreground uppercase tracking-[0.2em] flex items-center gap-2 font-bold">
            <BookOpen className="w-3.5 h-3.5 text-primary" /> Grimório Conhecido
          </h3>
          <button 
            onClick={() => setIsAdding(!isAdding)}
            className="flex items-center gap-1 text-[10px] uppercase font-bold text-primary hover:text-white bg-primary/10 px-3 py-1 rounded-sm transition-all"
          >
            {isAdding ? <X className="w-3 h-3" /> : <Plus className="w-3 h-3" />} 
            {isAdding ? 'Cancelar' : 'Nova Magia'}
          </button>
        </div>

        {isAdding && (
          <div className="bg-neutral-900/80 border border-primary/30 p-5 space-y-4 rounded-sm animate-in slide-in-from-top-2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input 
                placeholder="Nome da Magia"
                className="bg-black/50 border border-white/10 p-2.5 text-sm text-white outline-none focus:border-primary"
                value={newSpell.name}
                onChange={e => setNewSpell({...newSpell, name: e.target.value})}
              />
              <select 
                className="bg-black/50 border border-white/10 p-2.5 text-sm text-white outline-none"
                value={newSpell.level}
                onChange={e => setNewSpell({...newSpell, level: Number(e.target.value)})}
              >
                <option value={0}>Truque (Lvl 0)</option>
                {[1,2,3,4,5,6,7,8,9].map(n => <option key={n} value={n}>Nível {n}</option>)}
              </select>
            </div>
            <textarea 
              placeholder="Descrição dos efeitos..."
              className="w-full bg-black/50 border border-white/10 p-3 text-sm text-white outline-none h-24 rounded-sm resize-none"
              value={newSpell.description}
              onChange={e => setNewSpell({...newSpell, description: e.target.value})}
            />
            <button onClick={handleAddSpell} className="w-full bg-primary text-black font-bold py-3 rounded-sm uppercase text-xs tracking-widest hover:brightness-110 active:scale-[0.98]">
              Gravar no Grimório
            </button>
          </div>
        )}

        {/* LISTAGEM DE MAGIAS */}
        <div className="grid grid-cols-1 gap-2">
          {Array.isArray(spells) && spells.length > 0 ? (
            spells.sort((a: any, b: any) => a.level - b.level).map((spell: any) => (
              <div key={spell.id} className="group bg-white/5 border border-white/5 hover:border-primary/20 rounded-sm transition-all overflow-hidden">
                <div 
                  className="flex items-center justify-between p-4 cursor-pointer"
                  onClick={() => setExpandedSpellId(expandedSpellId === spell.id ? null : spell.id)}
                >
                  <div className="flex items-center gap-4">
                    <button 
                      onClick={(e) => {
                        e.stopPropagation(); // Não expande ao clicar no círculo de preparado
                        onTogglePrepared(spell.id, spell.prepared);
                      }}
                      className={`w-4 h-4 rounded-full transition-all flex items-center justify-center ${
                        spell.prepared ? 'bg-primary shadow-[0_0_12px_rgba(234,179,8,0.4)]' : 'border border-primary/30'
                      }`}
                    >
                      {spell.prepared && <Sparkles className="w-2.5 h-2.5 text-black" />}
                    </button>
                    <div>
                      <h4 className="text-sm font-bold uppercase text-white group-hover:text-primary transition-colors">{spell.name}</h4>
                      <p className="text-[9px] text-muted-foreground uppercase font-bold tracking-tighter">
                        {spell.level === 0 ? 'Truque' : `${spell.level}º Nível`}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteSpell(spell.id);
                      }} 
                      className="text-muted-foreground hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                    {expandedSpellId === spell.id ? <ChevronUp className="w-4 h-4 text-primary" /> : <ChevronDown className="w-4 h-4 text-muted-foreground" />}
                  </div>
                </div>

                {/* DESCRIÇÃO EXPANSÍVEL */}
                {expandedSpellId === spell.id && spell.description && (
                  <div className="px-4 pb-4 animate-in slide-in-from-top-2 duration-200">
                    <div className="text-[11px] text-muted-foreground/90 leading-relaxed border-l-2 border-primary/30 pl-4 py-1 italic bg-primary/5">
                      {spell.description}
                    </div>
                  </div>
                )}
              </div>
            ))
          ) : (
            <div className="text-center py-12 text-muted-foreground/20 italic text-xs uppercase tracking-[0.2em]">
              Grimório Vazio
            </div>
          )}
        </div>
      </div>
    </div>
  );
};