export interface Ability {
  name: string;
  description: string;
  source: string;
}

export interface InventoryItem {
  name: string;
  quantity: number;
  weight?: number;
  equipped?: boolean;
}

export interface Spell {
  name: string;
  level: number; // 0 for cantrips
  school: string;
  prepared?: boolean;
}

export interface SpellSlot {
  level: number;
  total: number;
  used: number;
}

export interface SpellCasting {
  ability: 'intelligence' | 'wisdom' | 'charisma';
  cantrips: Spell[];
  spells: Spell[];
  spellSlots: SpellSlot[];
}

export interface Character {
  id: string;
  name: string;
  classes: string[];
  race: string;
  level: number;
  quote: string;
  portrait: string;
  attributes: {
    strength: number;
    dexterity: number;
    constitution: number;
    intelligence: number;
    wisdom: number;
    charisma: number;
  };
  skills: {
    name: string;
    attribute: keyof Character['attributes'];
    proficient: boolean;
  }[];
  hitPoints: {
    current: number;
    max: number;
  };
  armorClass: number;
  proficiencyBonus: number;
  size: string;
  speed: number;
  experience: {
    current: number;
    nextLevel: number;
  };
  abilities: Ability[];
  inventory: InventoryItem[];
  spellCasting?: SpellCasting;
}

export const getModifier = (score: number): number => {
  return Math.floor((score - 10) / 2);
};

export const formatModifier = (score: number): string => {
  const mod = getModifier(score);
  return mod >= 0 ? `+${mod}` : `${mod}`;
};
