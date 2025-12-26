import { useState } from 'react';
import { Plus, BookOpen, ChevronDown, ChevronUp, Trash2 } from 'lucide-react';

// Adicionamos onDeleteAbility às props
export const AbilitiesSection = ({ abilities, onAddAbility, onDeleteAbility }: any) => {
  const [isAdding, setIsAdding] = useState(false);
  const [newAbi, setNewAbi] = useState({ name: '', description: '' });
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAbi.name) return;
    onAddAbility(newAbi);
    setNewAbi({ name: '', description: '' });
    setIsAdding(false);
  };

  return (
    <div className="parchment-bg worn-border p-6 shadow-xl">
      <h2 className="font-display text-2xl text-primary mb-4 uppercase tracking-widest flex items-center gap-2 border-b border-primary/20 pb-2">
        <BookOpen className="w-6 h-6" /> Habilidades & Talentos
      </h2>

      <div className="space-y-3">
        {abilities.map((ability: any, index: number) => (
          <div key={ability.id || index} className="border border-primary/10 rounded-sm bg-black/5 overflow-hidden group">
            <div className="flex items-center bg-transparent hover:bg-primary/5 transition-colors">
              {/* Botão de Expandir (ocupa a maior parte) */}
              <button 
                onClick={() => setExpandedIndex(expandedIndex === index ? null : index)}
                className="flex-1 flex items-center justify-between p-3 text-left"
              >
                <span className="font-display text-sm uppercase tracking-wider text-foreground">
                  {ability.name}
                </span>
                {expandedIndex === index ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>

              {/* BOTÃO DE DELETAR (Aparece ao passar o mouse ou fixo em mobile) */}
              <button
                onClick={(e) => {
                  e.stopPropagation(); // Evita expandir ao clicar no lixo
                  if(confirm("Deseja apagar esta habilidade?")) onDeleteAbility(ability.id);
                }}
                className="p-3 text-muted-foreground hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all"
                title="Excluir Habilidade"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
            
            {expandedIndex === index && (
              <div className="p-3 border-t border-primary/10 bg-white/5 animate-in slide-in-from-top-1 duration-200">
                <p className="font-body text-sm text-muted-foreground leading-relaxed whitespace-pre-wrap">
                  {ability.description || "Nenhuma descrição fornecida."}
                </p>
              </div>
            )}
          </div>
        ))}

        {isAdding ? (
          <form onSubmit={handleSubmit} className="mt-4 p-4 border border-dashed border-primary/30 rounded bg-primary/5 space-y-3 animate-in fade-in">
            <input 
              className="w-full bg-transparent border-b border-primary/50 p-2 text-sm outline-none placeholder:text-muted-foreground/50 text-white"
              placeholder="Nome da habilidade (ex: Fúria, Visão no Escuro...)"
              value={newAbi.name}
              onChange={e => setNewAbi({...newAbi, name: e.target.value})}
              autoFocus
            />
            <textarea 
              className="w-full bg-black/20 border border-primary/20 p-2 text-sm outline-none min-h-[100px] rounded-sm focus:border-primary/50 text-white"
              placeholder="Descrição da habilidade..."
              value={newAbi.description}
              onChange={e => setNewAbi({...newAbi, description: e.target.value})}
            />
            <div className="flex justify-end gap-4 text-[10px] uppercase tracking-widest font-bold">
              <button type="button" onClick={() => setIsAdding(false)} className="text-muted-foreground hover:text-white">Cancelar</button>
              <button type="submit" className="text-primary hover:brightness-125">Gravar Característica</button>
            </div>
          </form>
        ) : (
          <button 
            onClick={() => setIsAdding(true)}
            className="w-full py-3 border border-dashed border-primary/20 text-muted-foreground hover:text-primary hover:border-primary/50 transition-all flex items-center justify-center gap-2 text-xs uppercase tracking-widest mt-2"
          >
            <Plus className="w-4 h-4" /> Adicionar Característica
          </button>
        )}
      </div>
    </div>
  );
};