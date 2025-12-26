import { formatModifier } from '@/types/character';

interface AttributeBlockProps {
  name: string;
  shortName: string;
  value: number;
}

export const AttributeBlock = ({ name, shortName, value }: AttributeBlockProps) => {
  return (
    <div className="attribute-block min-w-[70px] md:min-w-[80px]">
      <span className="font-display text-[10px] md:text-xs text-muted-foreground uppercase tracking-widest">
        {shortName}
      </span>
      <span className="font-display text-2xl md:text-3xl text-primary text-shadow-gothic">
        {formatModifier(value)}
      </span>
      <span className="font-body text-xs text-foreground/70 mt-1">
        {value}
      </span>
    </div>
  );
};
