import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Pencil, Check, X } from 'lucide-react';
import { LucideIcon } from 'lucide-react';

interface EditableStatCardProps {
  label: string;
  value: number | string;
  icon: LucideIcon;
  onSave: (value: number | string) => void;
  suffix?: string;
  isNumber?: boolean;
  iconColor?: string;
  large?: boolean;
}

export const EditableStatCard = ({
  label,
  value,
  icon: Icon,
  onSave,
  suffix,
  isNumber = true,
  iconColor = 'text-primary',
  large = false,
}: EditableStatCardProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(String(value));

  const handleSave = () => {
    const newValue = isNumber ? Number(editValue) : editValue;
    onSave(newValue);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditValue(String(value));
    setIsEditing(false);
  };

  return (
    <div className="worn-border bg-card/50 rounded-sm p-3 md:p-4 group relative">
      <div className="flex items-center gap-1.5 md:gap-2 mb-1 md:mb-2">
        <Icon className={`w-3.5 h-3.5 md:w-4 md:h-4 ${iconColor}`} />
        <span className="font-display text-[10px] md:text-xs text-muted-foreground tracking-widest uppercase">
          {label}
        </span>
      </div>
      
      {isEditing ? (
        <div className="flex items-center gap-2">
          <Input
            type={isNumber ? 'number' : 'text'}
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            className="h-8 w-20 text-sm bg-background/50"
            autoFocus
          />
          <button
            onClick={handleSave}
            className="p-1 text-primary hover:text-primary/80 transition-colors"
          >
            <Check className="w-4 h-4" />
          </button>
          <button
            onClick={handleCancel}
            className="p-1 text-muted-foreground hover:text-foreground transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <div className="flex items-center justify-between">
          <div className={`font-display ${large ? 'text-2xl md:text-3xl' : 'text-base md:text-lg'} text-foreground`}>
            {value}
            {suffix && <span className="text-xs text-muted-foreground ml-1">{suffix}</span>}
          </div>
          <button
            onClick={() => setIsEditing(true)}
            className="opacity-0 group-hover:opacity-100 p-1 text-muted-foreground hover:text-primary transition-all"
          >
            <Pencil className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
};
