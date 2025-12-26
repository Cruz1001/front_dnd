import { useState } from "react";
import { Character } from "@/types/character";

interface CharacterCardProps {
  character: Character & { image: string };
  onSelect: (character: Character) => void;
  index: number;
}

export const CharacterCard = ({ character, onSelect, index }: CharacterCardProps) => {
  const [isHovered, setIsHovered] = useState(false);

  // Função segura para extrair o nome da classe (seja array ou objeto)
  const renderClasses = () => {
    const cls = character.classes as any;
    if (Array.isArray(cls)) {
      return cls.map(c => (typeof c === 'object' ? c.name : c)).join(", ");
    }
    return typeof cls === 'object' ? cls.name : cls;
  };

  return (
    <button
      className="character-card w-full text-left rounded-sm animate-fade-in cursor-pointer group"
      style={{ animationDelay: `${index * 150}ms`, animationFillMode: "both" }}
      onClick={() => onSelect(character)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative aspect-[3/4] overflow-hidden">
        <img
          src={character.image || "/portraits/default.png"}
          alt={character.name}
          className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105 group-hover:brightness-75"
        />
        <div className={`absolute inset-0 bg-background/60 transition-opacity duration-500 ${isHovered ? "opacity-100" : "opacity-0"}`} />
        <div className={`absolute inset-0 flex items-center justify-center p-4 transition-opacity duration-500 ${isHovered ? "opacity-100" : "opacity-0"}`}>
          <p className="text-foreground/90 text-center font-body italic text-sm">
            {character.quote || "Sem frase por enquanto"}
          </p>
        </div>
      </div>

      <div className="p-4 bg-secondary/30">
        <h3 className="font-display text-lg text-primary">{character.name}</h3>
        <p className="font-body text-muted-foreground text-sm mt-1">
          {character.race} {renderClasses()} • Nível {character.level}
        </p>
      </div>
    </button>
  );
};