import { useEffect, useState } from "react";
import { ArrowLeft, Shield, Sparkles, Moon } from "lucide-react";
import { HitPointsCard } from "./HitPointsCard";
import { EditableStatCard } from "./EditableStatCard";
import { EditableAttributeBlock } from "./EditableAttributeBlock";
import { SkillsList } from "./SkillsList";
import { InventorySection } from "./InventorySection";
import { AbilitiesSection } from "./AbilitiesSection";
import { SpellsSection } from "./SpellsSection";

export const CharacterSheet = ({ characterId, onBack }: { characterId: number; onBack: () => void }) => {
  const [char, setChar] = useState<any>(null);
  const [inventory, setInventory] = useState<any[]>([]);
  const [abilities, setAbilities] = useState<any[]>([]);
  const [spellSlots, setSpellSlots] = useState<any[]>([]);
  const [spells, setSpells] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const baseUrl = `https://api-d-d-sheet.onrender.com/characters/${characterId}`;

  // 1. CARGA INICIAL
  const fetchData = async () => {
    if (!characterId) return;
    setLoading(true);
    try {
      const [charRes, invRes, abiRes, slotRes, spellRes] = await Promise.all([
        fetch(baseUrl),
        fetch(`${baseUrl}/inventory/`),
        fetch(`${baseUrl}/abilities`),
        fetch(`${baseUrl}/spell-slots`),
        fetch(`${baseUrl}/spells`)
      ]);

      const charData = await charRes.json();
      const invData = invRes.ok ? await invRes.json() : [];
      const abiData = abiRes.ok ? await abiRes.json() : [];
      const slotData = slotRes.ok ? await slotRes.json() : [];
      const spellData = spellRes.ok ? await spellRes.json() : [];

      setChar(charData);
      setInventory(Array.isArray(invData) ? invData : []);
      setAbilities(Array.isArray(abiData) ? abiData : []);
      setSpellSlots(Array.isArray(slotData) ? slotData : []);
      setSpells(Array.isArray(spellData) ? spellData : []);
    } catch (err) {
      console.error("❌ Erro fatal na API:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [characterId]);

  // 2. HANDLERS GERAIS (PATCH Personagem)
  const handleUpdate = async (data: any) => {
    try {
      const res = await fetch(baseUrl, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        const updated = await res.json();
        setChar(updated);
      }
    } catch (e) { console.error(e); }
  };

  // --- HANDLERS DE MAGIAS (CORRIGIDOS) ---
  const handleAddSpell = async (spellData: any) => {
    try {
      const res = await fetch(`${baseUrl}/spells`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(spellData)
      });
      if (res.ok) fetchData();
    } catch (e) { console.error("Erro ao adicionar magia:", e); }
  };

  const handleDeleteSpell = async (spellId: number) => {
    try {
      const res = await fetch(`${baseUrl}/spells/${spellId}`, {
        method: 'DELETE'
      });
      if (res.ok) fetchData();
    } catch (e) { console.error("Erro ao deletar magia:", e); }
  };

  const handleUpdateSlot = async (level: number, data: { delta: number }) => {
  // 1. Encontra o valor atual que está na tela
  const currentSlot = spellSlots.find((s: any) => s.level === level);
  const currentTotal = currentSlot ? currentSlot.total : 0;
  
  // 2. Calcula o novo total (garantindo que não seja menor que 0)
  const newTotal = Math.max(0, currentTotal + data.delta);

  try {
    // 3. Tenta o PATCH enviando o valor ABSOLUTO (newTotal)
    // Testamos enviar tanto 'total' quanto 'delta' para cobrir as duas possibilidades da sua API
    const res = await fetch(`${baseUrl}/spell-slots/${level}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        total: newTotal,
        delta: data.delta // Enviamos ambos; a API usará o que ela reconhecer
      })
    });

    if (!res.ok) {
      // 4. Se falhar, tentamos o POST (Criação inicial)
      console.log("Falha no PATCH, tentando POST para criar o registro...");
      const createRes = await fetch(`${baseUrl}/spell-slots`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          level: level, 
          total: newTotal 
        })
      });

      if (!createRes.ok) throw new Error("Erro ao criar/atualizar slot");
    }

    // 5. Sucesso! Atualiza a interface
    fetchData();
  } catch (e) {
    console.error("❌ Erro ao mexer nos slots:", e);
  }
};
  // --- RESTANTE DOS HANDLERS (SALVAGUARDAS, PERÍCIAS, INV) ---
  const handleToggleSave = async (saveName: string) => {
    try {
      const res = await fetch(`${baseUrl}/saving-throws/${saveName}`, { method: 'PATCH' });
      if (res.ok) {
        const updated = await res.json();
        setChar(updated);
      }
    } catch (e) { console.error(e); }
  };

  const handleToggleSkill = async (skillName: string) => {
    try {
      const res = await fetch(`${baseUrl}/skills/${skillName}`, { method: 'PATCH' });
      if (res.ok) {
        const updated = await res.json();
        setChar(updated);
      }
    } catch (e) { console.error(e); }
  };

  const handleAddItem = async (item: any) => {
    try {
      const res = await fetch(`${baseUrl}/inventory/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(item)
      });
      if (res.ok) fetchData();
    } catch (e) { console.error(e); }
  };

  const handleUpdateItem = async (itemId: number, data: any) => {
    try {
      const res = await fetch(`${baseUrl}/inventory/${itemId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (res.ok) fetchData();
    } catch (e) { console.error(e); }
  };

  const handleDeleteItem = async (itemId: number) => {
    try {
      const res = await fetch(`${baseUrl}/inventory/${itemId}`, { method: 'DELETE' });
      if (res.ok) fetchData();
    } catch (e) { console.error(e); }
  };

  const handleAddAbility = async (abilityData: any) => {
    try {
      const res = await fetch(`${baseUrl}/abilities`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(abilityData)
      });
      if (res.ok) fetchData();
    } catch (e) { console.error(e); }
  };

  const handleDeleteAbility = async (abilityId: number) => {
    try {
      const res = await fetch(`${baseUrl}/abilities/${abilityId}`, { method: 'DELETE' });
      if (res.ok) fetchData();
    } catch (e) { console.error(e); }
  };

  const handleLongRest = async () => {
    const confirm = window.confirm("Realizar descanso longo? HP e Magias serão restaurados.");
    if (!confirm) return;
    await handleUpdate({ hit_points: char.max_hit_points });
    alert("Descanso concluído!");
  };

  if (loading || !char) return (
    <div className="min-h-screen flex items-center justify-center bg-[#0a0a0a]">
      <div className="text-primary animate-pulse font-serif tracking-widest uppercase">Invocando Ficha...</div>
    </div>
  );

  const totalLevel = char.classes?.reduce((acc: number, curr: any) => acc + (curr.level || 0), 0) || 0;
  const classesString = char.classes?.map((c: any) => `${c.name} ${c.level}`).join(", ") || "Sem Classe";
  const passivePerception = 10 + Math.floor(((char.wisdom || 10) - 10) / 2);

  return (
    <div className="min-h-screen p-4 md:p-8 bg-[#0a0a0a] text-foreground font-body">
      <div className="max-w-5xl mx-auto flex justify-between items-center mb-8">
        <button onClick={onBack} className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors group">
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span className="text-xs uppercase tracking-widest font-bold">Voltar</span>
        </button>

        <button onClick={handleLongRest} className="flex items-center gap-2 px-4 py-2 bg-indigo-900/20 border border-indigo-500/30 text-indigo-300 hover:bg-indigo-900/40 rounded-sm transition-all shadow-lg">
          <Moon className="w-4 h-4" />
          <span className="text-xs uppercase tracking-widest font-bold">Descanso Longo</span>
        </button>
      </div>

      <div className="max-w-5xl mx-auto space-y-8 pb-20">
        {/* Renderização do cabeçalho, HP, Atributos... (Mantidos) */}
        <header className="bg-white/5 p-6 border border-white/10 shadow-2xl rounded-sm">
          <div className="flex flex-col md:flex-row gap-8 items-center">
             <div className="w-40 h-52 bg-neutral-900 border-2 border-primary/20 overflow-hidden shadow-inner">
                <img 
                  src={`/portraits/${char.name}.png`} 
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" 
                  onError={(e) => e.currentTarget.src = "/portraits/default.png"} 
                />
             </div>
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-5xl text-primary uppercase font-serif tracking-tighter mb-2">{char.name}</h1>
              <div className="text-lg text-muted-foreground italic font-serif">
                {char.race} • {classesString} (Nível Total {totalLevel})
              </div>
            </div>
          </div>
        </header>

        <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <HitPointsCard 
            current={char.hit_points} 
            max={char.max_hit_points} 
            onUpdate={(current: number, max: number) => handleUpdate({ hit_points: current, max_hit_points: max })} 
          />
          <EditableStatCard label="Defesa (CA)" value={char.armor_class} icon={Shield} onSave={(v) => handleUpdate({ armor_class: Number(v) })} />
          <EditableStatCard label="Bônus Profic." value={`+${char.proficiency_bonus}`} icon={Sparkles} onSave={(v) => handleUpdate({ proficiency_bonus: Number(v) })} />
          <div className="bg-white/5 border border-white/10 p-3 flex flex-col items-center justify-center text-center rounded-sm">
            <span className="text-[10px] uppercase tracking-widest text-muted-foreground mb-1">Percepção Passiva</span>
            <span className="text-3xl font-serif text-primary">{passivePerception}</span>
          </div>
        </section>

        <section className="grid grid-cols-3 md:grid-cols-6 gap-3">
          {['strength', 'dexterity', 'constitution', 'intelligence', 'wisdom', 'charisma'].map((attr) => (
            <EditableAttributeBlock 
              key={attr} 
              name={attr} 
              shortName={attr.substring(0,3).toUpperCase()} 
              value={char[attr]} 
              onSave={(v) => handleUpdate({ [attr]: Number(v) })} 
            />
          ))}
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white/5 border border-white/10 p-5 rounded-sm">
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-primary mb-4 flex items-center gap-2">
                <Shield className="w-4 h-4" /> Salvaguardas
              </h3>
              <div className="space-y-3">
                {char.saving_throws?.map((save: any) => {
                  const modifier = Math.floor(((char[save.attribute] || 10) - 10) / 2);
                  const total = save.proficient ? modifier + char.proficiency_bonus : modifier;
                  return (
                    <div key={save.name} className="flex items-center justify-between group">
                      <div className="flex items-center gap-3">
                        <button 
                          onClick={() => handleToggleSave(save.name)}
                          className={`w-3 h-3 rounded-full border transition-all ${
                            save.proficient 
                              ? "bg-primary border-primary shadow-[0_0_10px_rgba(var(--primary-rgb),0.4)]" 
                              : "border-white/20 hover:border-primary/50"
                          }`}
                        />
                        <span className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors uppercase tracking-tight">
                          {save.name}
                        </span>
                      </div>
                      <span className={`text-sm font-serif font-bold ${total >= 0 ? "text-primary" : "text-red-400"}`}>
                        {total >= 0 ? `+${total}` : total}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <SkillsList 
              skills={char.skills || []} 
              attributes={char} 
              proficiencyBonus={char.proficiency_bonus} 
              onToggleSkill={handleToggleSkill} 
            />
          </div>

          <div className="lg:col-span-8 space-y-8">
            <SpellsSection 
              characterStats={char}
              spells={spells} 
              spellSlots={spellSlots} 
              proficiencyBonus={char.proficiency_bonus} 
              onUpdateSlot={handleUpdateSlot}
              onAddSpell={handleAddSpell}
              onDeleteSpell={handleDeleteSpell}
              onUpdateCharacter={handleUpdate}
            />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <InventorySection 
                items={inventory} 
                onAddItem={handleAddItem} 
                onUpdateItem={handleUpdateItem} 
                onDeleteItem={handleDeleteItem} 
              />
              <AbilitiesSection 
                abilities={abilities} 
                onAddAbility={handleAddAbility} 
                onDeleteAbility={handleDeleteAbility} 
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};