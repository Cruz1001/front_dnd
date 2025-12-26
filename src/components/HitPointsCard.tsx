import { useState } from 'react';
import { Heart, Plus, Minus, Pencil, Check, X } from 'lucide-react';
import { Input } from '@/components/ui/input';

interface HitPointsCardProps {
  current: number;
  max: number;
  onUpdate: (current: number, max: number) => void;
}

export const HitPointsCard = ({ current, max, onUpdate }: HitPointsCardProps) => {
  const [isEditingMax, setIsEditingMax] = useState(false);
  const [editMaxValue, setEditMaxValue] = useState(String(max));
  
  const healthPercentage = (current / max) * 100;

  const adjustHealth = (amount: number) => {
    const newCurrent = Math.min(Math.max(0, current + amount), max);
    onUpdate(newCurrent, max);
  };

  const handleSaveMax = () => {
    const newMax = Math.max(1, Number(editMaxValue));
    const newCurrent = Math.min(current, newMax);
    onUpdate(newCurrent, newMax);
    setIsEditingMax(false);
  };

  const handleCancelMax = () => {
    setEditMaxValue(String(max));
    setIsEditingMax(false);
  };

  return (
    <div className="worn-border bg-card/50 rounded-sm p-4 group">
      <div className="flex items-center gap-2 mb-2">
        <Heart className="w-4 h-4 text-accent" />
        <span className="font-display text-xs text-muted-foreground tracking-widest uppercase">
          Pontos de Vida
        </span>
      </div>
      
      <div className="flex items-center gap-2 mb-2">
        {/* Decrease buttons */}
        <div className="flex gap-1">
          <button
            onClick={() => adjustHealth(-5)}
            className="w-7 h-7 flex items-center justify-center bg-accent/20 hover:bg-accent/40 text-accent rounded-sm transition-colors text-xs font-bold"
          >
            -5
          </button>
          <button
            onClick={() => adjustHealth(-1)}
            className="w-7 h-7 flex items-center justify-center bg-accent/20 hover:bg-accent/40 text-accent rounded-sm transition-colors text-xs font-bold"
          >
            -1
          </button>
        </div>
        
        {/* Current / Max display */}
        <div className="font-display text-xl md:text-2xl text-foreground flex-1 text-center">
          {current}
          <span className="text-muted-foreground text-base mx-1">/</span>
          {isEditingMax ? (
            <span className="inline-flex items-center gap-1">
              <Input
                type="number"
                value={editMaxValue}
                onChange={(e) => setEditMaxValue(e.target.value)}
                className="h-7 w-14 text-sm bg-background/50 inline-block"
                autoFocus
              />
              <button onClick={handleSaveMax} className="p-0.5 text-primary hover:text-primary/80">
                <Check className="w-3.5 h-3.5" />
              </button>
              <button onClick={handleCancelMax} className="p-0.5 text-muted-foreground hover:text-foreground">
                <X className="w-3.5 h-3.5" />
              </button>
            </span>
          ) : (
            <span 
              className="text-muted-foreground text-base cursor-pointer hover:text-primary transition-colors group/max"
              onClick={() => setIsEditingMax(true)}
            >
              {max}
              <Pencil className="w-2.5 h-2.5 inline ml-1 opacity-0 group-hover/max:opacity-100" />
            </span>
          )}
        </div>
        
        {/* Increase buttons */}
        <div className="flex gap-1">
          <button
            onClick={() => adjustHealth(1)}
            className="w-7 h-7 flex items-center justify-center bg-primary/20 hover:bg-primary/40 text-primary rounded-sm transition-colors text-xs font-bold"
          >
            +1
          </button>
          <button
            onClick={() => adjustHealth(5)}
            className="w-7 h-7 flex items-center justify-center bg-primary/20 hover:bg-primary/40 text-primary rounded-sm transition-colors text-xs font-bold"
          >
            +5
          </button>
        </div>
      </div>
      
      {/* Health bar */}
      <div className="h-2 bg-secondary rounded-sm overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-accent to-blood transition-all duration-500"
          style={{ width: `${healthPercentage}%` }}
        />
      </div>
    </div>
  );
};
