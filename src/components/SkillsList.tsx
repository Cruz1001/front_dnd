import { Character, getModifier } from '@/types/character';

interface SkillsListProps {
  skills: Character['skills'];
  attributes: any;
  proficiencyBonus: number;
  onToggleSkill?: (skillName: string) => void;
}

const attributeShortNames: Record<string, string> = {
  strength: 'FOR',
  dexterity: 'DES',
  constitution: 'CON',
  intelligence: 'INT',
  wisdom: 'SAB',
  charisma: 'CAR',
};

export const SkillsList = ({ skills, attributes, proficiencyBonus, onToggleSkill }: SkillsListProps) => {
  
  // ORDENAÇÃO: Garante que as perícias fiquem sempre de A-Z, 
  // impedindo que elas "pulem" de lugar ao serem marcadas.
  const sortedSkills = [...skills].sort((a, b) => a.name.localeCompare(b.name));

  const getSkillModifier = (skill: any) => {
    // Busca o valor do atributo (ex: attributes['strength'])
    const attrValue = attributes[skill.attribute] || 10;
    const attrMod = Math.floor((attrValue - 10) / 2);
    const total = skill.proficient ? attrMod + proficiencyBonus : attrMod;
    return total >= 0 ? `+${total}` : `${total}`;
  };

  return (
    <div className="worn-border bg-card/50 rounded-sm overflow-hidden">
      <div className="p-3 bg-secondary/50 border-b border-border">
        <h3 className="font-display text-sm md:text-base text-primary tracking-widest uppercase">
          Perícias
        </h3>
      </div>
      
      <div className="max-h-[500px] overflow-y-auto custom-scrollbar">
        {/* Usamos sortedSkills aqui para manter a ordem fixa */}
        {sortedSkills.map((skill, index) => (
          <div 
            key={skill.name} 
            className="skill-row flex items-center justify-between p-3 border-b border-primary/5 hover:bg-primary/5 transition-colors cursor-pointer group"
            onClick={() => onToggleSkill?.(skill.name)}
          >
            <div className="flex items-center gap-3">
              {/* Checkbox circular de proficiência */}
              <div className={`w-3 h-3 rounded-full border border-primary transition-all duration-300 ${
                skill.proficient 
                ? 'bg-primary shadow-[0_0_8px_rgba(234,179,8,0.6)]' 
                : 'bg-transparent'
              }`} />
              
              <div className="flex flex-col">
                <span className={`font-body text-sm transition-colors ${
                  skill.proficient ? 'text-foreground font-bold' : 'text-muted-foreground'
                }`}>
                  {skill.name}
                </span>
                <span className="font-body text-[10px] text-muted-foreground/60 uppercase">
                  {attributeShortNames[skill.attribute]}
                </span>
              </div>
            </div>

            <span className={`font-display text-lg tracking-tighter ${
              skill.proficient ? 'text-primary drop-shadow-[0_0_2px_rgba(234,179,8,0.3)]' : 'text-foreground/50'
            }`}>
              {getSkillModifier(skill)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};