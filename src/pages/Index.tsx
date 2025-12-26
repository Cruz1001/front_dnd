import { useEffect, useState } from "react";
import { Character } from "@/types/character";
import { CharacterSelection } from "@/components/CharacterSelection";
import { CharacterSheet } from "@/components/CharacterSheet";

const API_URL = "https://api-d-d-sheet.onrender.com";

const Index = () => {
  const [characters, setCharacters] = useState<(Character & { image: string })[]>([]);
  const [selectedCharacterId, setSelectedCharacterId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCharacters = async () => {
      try {
        const res = await fetch(`${API_URL}/characters`);
        const data: Character[] = await res.json();

        const withImages = data.map(c => ({
          ...c,
          image: `/portraits/${encodeURIComponent(c.name)}.png`,
        }));

        setCharacters(withImages);
      } catch (err) {
        console.error("❌ Erro ao buscar personagens:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchCharacters();
  }, []);

  if (loading) return <p className="text-center mt-10">Carregando personagens...</p>;

  return (
    <main className="min-h-screen bg-background">
      {selectedCharacterId === null ? (
        <CharacterSelection
          characters={characters}
          onSelectCharacter={(char) => {
            console.log("➡️ Personagem selecionado:", char.id);
            setSelectedCharacterId(char.id); // Define o ID para abrir a ficha
          }}
        />
      ) : (
        <CharacterSheet
          characterId={selectedCharacterId}
          onBack={() => setSelectedCharacterId(null)} // Volta para a lista
        />
      )}
    </main>
  );
};

export default Index;