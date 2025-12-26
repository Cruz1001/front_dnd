import { useState } from 'react';
import { formatModifier } from '@/types/character';
import { Input } from '@/components/ui/input';
import { Pencil, Check, X } from 'lucide-react';

interface EditableAttributeBlockProps {
  name: string;
  shortName: string;
  value: number;
  onSave: (value: number) => void;
}

export const EditableAttributeBlock = ({ name, shortName, value, onSave }: EditableAttributeBlockProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(String(value));

  const handleSave = () => {
    const newValue = Math.max(1, Math.min(30, Number(editValue)));
    onSave(newValue);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditValue(String(value));
    setIsEditing(false);
  };

  return (
    <div className="attribute-block min-w-[70px] md:min-w-[80px] group relative">
      <span className="font-display text-[10px] md:text-xs text-muted-foreground uppercase tracking-widest">
        {shortName}
      </span>
      <span className="font-display text-2xl md:text-3xl text-primary text-shadow-gothic">
        {formatModifier(value)}
      </span>
      
      {isEditing ? (
        <div className="flex items-center justify-center gap-1 mt-1">
          <Input
            type="number"
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            className="h-6 w-12 text-xs text-center bg-background/50"
            min={1}
            max={30}
            autoFocus
          />
          <button onClick={handleSave} className="p-0.5 text-primary hover:text-primary/80">
            <Check className="w-3 h-3" />
          </button>
          <button onClick={handleCancel} className="p-0.5 text-muted-foreground hover:text-foreground">
            <X className="w-3 h-3" />
          </button>
        </div>
      ) : (
        <div 
          className="font-body text-xs text-foreground/70 mt-1 cursor-pointer hover:text-primary transition-colors flex items-center gap-1"
          onClick={() => setIsEditing(true)}
        >
          {value}
          <Pencil className="w-2.5 h-2.5 opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
      )}
    </div>
  );
};
