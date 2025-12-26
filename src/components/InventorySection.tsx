import { useState } from 'react';
import { Plus, Trash2, Package } from 'lucide-react';

export const InventorySection = ({ items, onAddItem, onUpdateItem, onDeleteItem }: any) => {
  const [isAdding, setIsAdding] = useState(false);
  const [newItem, setNewItem] = useState({ name: '', quantity: 1, description: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddItem(newItem);
    setNewItem({ name: '', quantity: 1, description: '' });
    setIsAdding(false);
  };

  return (
    <div className="parchment-bg worn-border p-6 shadow-inner">
      <div className="space-y-4">
        {items.map((item: any) => (
          <div key={item.id} className="flex items-center justify-between border-b border-primary/10 py-3 group">
            <div className="flex-1">
              <div className="flex items-center gap-3">
                <Package className="w-4 h-4 text-primary/60" />
                <span className="font-body font-bold text-foreground">{item.name}</span>
                <span className="text-xs bg-secondary px-2 py-0.5 rounded text-muted-foreground">
                  x{item.quantity}
                </span>
              </div>
              {item.description && (
                <p className="text-xs text-muted-foreground mt-1 ml-7">{item.description}</p>
              )}
            </div>
            
            <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <button 
                onClick={() => onUpdateItem(item.id, { quantity: item.quantity + 1 })}
                className="p-1 hover:text-primary"
              > + </button>
              <button 
                onClick={() => onDeleteItem(item.id)}
                className="p-1 hover:text-destructive text-muted-foreground"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}

        {isAdding ? (
          <form onSubmit={handleSubmit} className="mt-4 p-4 border border-dashed border-primary/30 rounded space-y-3">
            <input 
              className="w-full bg-transparent border-b border-primary/50 p-1 text-sm outline-none"
              placeholder="Nome do item..."
              value={newItem.name}
              onChange={e => setNewItem({...newItem, name: e.target.value})}
              autoFocus
            />
            <div className="flex gap-4">
              <input 
                type="number"
                className="w-20 bg-transparent border-b border-primary/50 p-1 text-sm outline-none"
                placeholder="Qtd"
                value={newItem.quantity}
                onChange={e => setNewItem({...newItem, quantity: Number(e.target.value)})}
              />
              <input 
                className="flex-1 bg-transparent border-b border-primary/50 p-1 text-sm outline-none"
                placeholder="Descrição (opcional)"
                value={newItem.description}
                onChange={e => setNewItem({...newItem, description: e.target.value})}
              />
            </div>
            <div className="flex justify-end gap-2 text-xs uppercase tracking-widest">
              <button type="button" onClick={() => setIsAdding(false)}>Cancelar</button>
              <button type="submit" className="text-primary font-bold">Adicionar</button>
            </div>
          </form>
        ) : (
          <button 
            onClick={() => setIsAdding(true)}
            className="w-full py-2 border border-dashed border-primary/20 text-muted-foreground hover:text-primary hover:border-primary/50 transition-all flex items-center justify-center gap-2 text-sm uppercase tracking-tighter"
          >
            <Plus className="w-4 h-4" /> Adicionar Item ao Inventário
          </button>
        )}
      </div>
    </div>
  );
};