import { Character } from "@/types/character";
import { CharacterCard } from "./CharacterCard";
import { Skull, ChevronLeft, ChevronRight } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

interface CharacterSelectionProps {
  // Alteramos de 'number' para o tipo do personagem
  characters: (Character & { image: string })[];
  onSelectCharacter: (character: Character) => void; 
}

export const CharacterSelection = ({ characters, onSelectCharacter }: CharacterSelectionProps) => {
  return (
    <div className="min-h-screen p-4 md:p-8 flex flex-col">
      {/* Header */}
      <div className="text-center mb-8 md:mb-12 animate-fade-in">
        <div className="flex items-center justify-center gap-3 mb-4">
          <Skull className="w-6 h-6 md:w-8 md:h-8 text-primary" />
          <h1 className="font-display text-2xl md:text-4xl lg:text-5xl text-primary text-shadow-gothic tracking-widest uppercase">
            Escolha Seu Destino
          </h1>
          <Skull className="w-6 h-6 md:w-8 md:h-8 text-primary" />
        </div>
        <p className="font-body text-muted-foreground text-sm md:text-base italic max-w-md mx-auto">
          Cada alma carrega o peso de suas escolhas. Selecione um sobrevivente para ver seus fardos.
        </p>
        <div className="gothic-divider max-w-xs mx-auto mt-6" />
      </div>

      {/* Carousel */}
      <div className="flex-1 flex items-center justify-center px-8 md:px-16">
        <Carousel opts={{ align: "center", loop: true }} className="w-full max-w-5xl">
          <CarouselContent className="-ml-2 md:-ml-4">
            {characters.map((character, index) => (
              <CarouselItem
                key={character.id}
                className="pl-2 md:pl-4 basis-full sm:basis-1/2 lg:basis-1/3"
              >
                <CharacterCard
                    character={character}
                    index={index}
                    onSelect={() => onSelectCharacter(character)} // Mudamos aqui
                  />
              </CarouselItem>
            ))}
          </CarouselContent>

          <CarouselPrevious className="hidden sm:flex -left-12 bg-background/80 border-primary/30 text-primary hover:bg-primary/20 hover:text-primary" />
          <CarouselNext className="hidden sm:flex -right-12 bg-background/80 border-primary/30 text-primary hover:bg-primary/20 hover:text-primary" />
        </Carousel>
      </div>

      {/* Mobile swipe hint */}
      <div className="sm:hidden text-center mt-4">
        <p className="font-body text-muted-foreground/60 text-xs flex items-center justify-center gap-2">
          <ChevronLeft className="w-4 h-4" />
          Deslize para explorar
          <ChevronRight className="w-4 h-4" />
        </p>
      </div>
    </div>
  );
};
