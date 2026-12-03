/* ===================== catálogos ===================== */
const ARMOR_T=[["Cloth","Tela"],["Leather","Cuero"],["Mail","Malla"],["Plate","Placas"],["Shield","Escudo"],["Miscellaneous","Accesorios"],["Totem","Tótem"],["Idol","Ídolo"],["Libram","Tratado"],["Cosmetic","Cosmético"]];
const WEAP_T=[["Dagger","Daga"],["One-Handed Sword","Espada 1M"],["Two-Handed Sword","Espada 2M"],["One-Handed Mace","Maza 1M"],["Two-Handed Mace","Maza 2M"],["One-Handed Axe","Hacha 1M"],["Two-Handed Axe","Hacha 2M"],["Staff","Bastón"],["Polearm","Arma de asta"],["Fist Weapon","Puño"],["Wand","Varita"],["Bow","Arco"],["Gun","Arma de fuego"],["Crossbow","Ballesta"],["Thrown","Arrojadiza"],["Fishing Pole","Caña"],["Miscellaneous","Otras"],["Exotic","Exótica"]];
const TL=Object.fromEntries([...ARMOR_T.map(a=>["A:"+a[0],a[1]]),...WEAP_T.map(a=>["W:"+a[0],a[1]])]);
const STATS=[["sta","Aguante",["aguante","stamina","resistencia","sta"]],["agi","Agilidad",["agilidad","agility","agi"]],["int","Intelecto",["intelecto","intellect","inteligencia","int"]],["str","Fuerza",["fuerza","strength","str"]],["spi","Espíritu",["espiritu","spirit"]],
 ["crit","Crítico",["critico","crit"]],["hit","Golpe",["golpe","hit","acierto"]],["ap","P. ataque",["poder de ataque","attack power","ap"]],["sp","Daño y sanación",["poder con hechizos","poder de hechizos","spell power","sp","dano de hechizos"]],["heal","Sanación",["sanacion","curacion","healing"]],["sd","Daño hechizos",["spell damage"]],["mp5","Maná/5s",["mp5","mana"]],["def","Defensa",["defensa","defense"]],["dodge","Esquivar",["esquivar","esquiva","dodge"]],["parry","Parada",["parada","parry"]],["block","Bloqueo",["bloqueo","block"]]];
const STATS2=[["bv","Valor bloqueo",["valor de bloqueo"]],["exp","Pericia",["pericia","expertise"]],["haste","Celeridad",["celeridad","haste"]],["rap","P. ataque a dist.",["ataque a distancia"]],["hp5","Salud/5s",["hp5"]],["spen","Pen. hechizos",["penetracion"]],["barm","Armadura extra",["armadura extra"]],
 ["dps","DPS de arma",["dps"]],["arm","Armadura total",["armadura total"]],["rfire","Res. fuego",["resistencia al fuego","res fuego"]],["rfrost","Res. escarcha",["res escarcha"]],["rnat","Res. naturaleza",["res naturaleza"]],["rsha","Res. sombras",["res sombras"]],["rarc","Res. arcana",["res arcana"]]];
const ALLST=[...STATS,...STATS2]; const SL=Object.fromEntries(ALLST.map(s=>[s[0],s[1]]));
const FX=[
 ["any","Cualquier efecto",["efecto especial","efectos especiales","especial"],/./],
 ["equip","Pasivo (Equipar)",["pasivo","pasivos","equipar","equip"],/\bEquip:/i],
 ["use","Activable (Uso)",["activable","activables","uso","use"],/\bUse:/i],
 ["thorns","Púas / Reflejo",["puas","pua","espinas","reflejo","thorns","reflect"],/(?:inflict|deal|caus)\w*[^.|]*(?:damage|back)[^.|]*(?:attacker|strikes you|hits you|when hit)|reflects? \w+ spells|spikes sprout|releases an electrical charge that damages/i],
 ["shield","Escudo / Absorción",["escudo absorcion","absorcion","absorbe","barrera","absorb","shield"],/(?:use:|chance on hit:|chance of getting)[^|]*(?:absorbs?|shield of force|holy shield|spell shield)|provides? the target with a shield that absorbs/i],
 ["proc","Al golpear (Proc)",["proc","al golpear","chance on hit"],/Chance on hit:|on hit\b|on a successful melee attack|on striking the enemy|adds? \d+ \w+ damage to your (?:melee|weapon) attack|your (?:melee |spell )?attacks have a chance|your spells have a chance/i],
 ["heal","Curación / Robo vida",["curacion","robo de vida","lifesteal","leech"],/\bheal(?:s|ing)?\b|restore[^.|]*health|steal[^.|]*life|lifesteal|drain[^.|]*life|leech|health every|health over/i],
 ["speed","Velocidad / Mov.",["velocidad","movimiento","speed","correr"],/run speed|movement speed|swim speed|mount speed|sprint|teleport|blink|feather fall|slow fall|water breathing|ghost wolf/i],
 ["cc","Control / Aturdir",["aturdir","stun","ralentizar","slow","miedo","fear","control"],/\bstun|slow(?:s|ing)?\b|snare|root|immobiliz|fear|sleep|incapacit|silence|disarm|knock|daze|chill|freeze|polymorph|blind|charm|taunt|interrupt/i],
 ["dispel","Inmunidad / Limpiar",["inmune","inmunidad","limpiar","dispel"],/\bimmune\b|removes? [^.|]*(?:effect|poison|disease|curse|magic)|dispels?|breaks? /i]];
const FX2=[
 ["resource","Maná / Ira / Energía",["ira","energia","rage","energy","restaurar mana"],/restore[^.|]*mana|mana every|mana over|increase rage|rage by|energy by|gain[^.|]*(?:mana|rage|energy)|mana cost/i],
 ["buff","Buff temporal",["buff","aumento temporal"],/(?:use:|chance on hit:)[^|]*increases? (?:your )?(?:attack power|spell|damage|healing|strength|agility|stamina|intellect|spirit|armor|critical|haste|dodge|parry|block|defense|resistance|all stats)/i],
 ["mitig","Reducción de daño",["reduccion de dano","invulnerable"],/reduces? (?:your )?damage taken|invulnerable to/i],
 ["summon","Invocación / Mascota",["invocar","invocacion","mascota","summon"],/\bsummon|calls forth|companion|guardian|mechanical|dragonling|yeti/i],
 ["vs_type","Daño vs tipo",["no muertos","demonios","bestias","undead","demons"],/\bvs\.?\s+(?:undead|demons?|beasts?|dragonkin|elementals?|giants?|humanoids?|mechanical|plants?|aquatic)|against (?:undead|demons?|beasts?|dragonkin|elementals?|giants?)/i],
 ["ability","Mejora habilidades",["habilidad","habilidades","cooldown"],/reduces? the (?:cooldown|rage cost|mana cost|energy cost) of|increases? the (?:damage|healing|amount|duration|range|speed|critical|holy damage)[^.|]*(?:of your|by your|done by your|absorbed by)/i],
 ["wskill","Habilidad armas",["habilidad con armas","weapon skill"],/\+\d+\s+(?:two-handed )?(?:swords|axes|maces|daggers|bows|guns|crossbows|staves|polearms|fist|unarmed) skill|increased (?:swords|axes|maces|daggers|bows|guns|crossbows|staves|polearms|fist|two-handed|unarmed|weapon)/i],
 ["prof","Profesiones / Sigilo",["pesca","sigilo","profesion","fishing","stealth"],/fishing|skinning|herbalism|mining|lockpicking|engineering|stealth|detect|track|treasure|pickpocket/i]];
const ALLFX=[...FX,...FX2]; const FXL=Object.fromEntries(ALLFX.map(f=>[f[0],f[1]]));
const STAT_ICO={
  agi:"🪶",sta:"❤️",barm:"🪨",arm:"🛡️",block:"🔰",haste:"⚡",crit:"🎯",sd:"🔥",sp:"🔮",def:"🏰",
  dps:"🗡️",spi:"✨",dodge:"💨",str:"💪",hit:"🏹",int:"🧠",mp5:"💧",ap:"⚔️",rap:"🎯",parry:"🤺",
  spen:"🌀",exp:"🎖️",rarc:"✴️",rfrost:"❄️",rfire:"🔥",rnat:"🌿",rsha:"🌑",hp5:"🩹",heal:"💚",bv:"🧱"
};
const FX_ICO={
  any:"✦",equip:"🔷",use:"▶️",thorns:"🌵",shield:"🛡️",proc:"⚡",heal:"💚",speed:"👟",cc:"⛓️",
  dispel:"🫧",resource:"💧",buff:"⬆️",mitig:"🧱",summon:"🐺",vs_type:"💀",ability:"🌟",wskill:"🗡️",prof:"🧭"
};
const statIco=k=>STAT_ICO[k]||"◆";
const fxIco=k=>FX_ICO[k]||"✦";
const alphaSort=list=>[...list].sort((a,b)=>a[1].localeCompare(b[1],EN?"en":"es",{sensitivity:"base"}));
function parseFx(raw){const s=new Set();if(!raw)return s;for(const f of ALLFX)if(f[3].test(raw))s.add(f[0]);return s;}
const SLOT_ES={"Head":"Cabeza","Neck":"Cuello","Shoulder":"Hombros","Shirt":"Camisa","Chest":"Pecho","Waist":"Cintura","Legs":"Piernas","Feet":"Pies","Wrist":"Muñecas","Hands":"Manos","Finger":"Dedo","Trinket":"Abalorio","Back":"Espalda","Shield":"Escudo","Held In Off-hand":"Sostener mano izq.","Relic":"Reliquia","Tabard":"Tabardo","Main Hand":"Mano derecha","Off Hand":"Mano izquierda","One-Hand":"Una mano","Two-Hand":"Dos manos","Ranged":"A distancia","Thrown":"Arrojadiza"};
const SLOT_AL={head:"Head",helm:"Head",neck:"Neck",shoulder:"Shoulder",shoulders:"Shoulder",chest:"Chest",waist:"Waist",belt:"Waist",legs:"Legs",feet:"Feet",boots:"Feet",wrist:"Wrist",bracers:"Wrist",hands:"Hands",gloves:"Hands",ring:"Finger",rings:"Finger",trinket:"Trinket",trinkets:"Trinket",cloak:"Back",back:"Back",cabeza:"Head",casco:"Head",yelmo:"Head",cuello:"Neck",collar:"Neck",amuleto:"Neck",hombros:"Shoulder",hombreras:"Shoulder",pecho:"Chest",peto:"Chest",tunica:"Chest",cintura:"Waist",cinturon:"Waist",faja:"Waist",piernas:"Legs",pantalones:"Legs",grebas:"Legs",pies:"Feet",botas:"Feet",munecas:"Wrist",brazales:"Wrist",manos:"Hands",guantes:"Hands",anillo:"Finger",anillos:"Finger",dedo:"Finger",abalorio:"Trinket",abalorios:"Trinket",capa:"Back",espalda:"Back",capas:"Back"};
const ARMOR_AL={tela:"Cloth",cloth:"Cloth",cuero:"Leather",leather:"Leather",malla:"Mail",mail:"Mail",placas:"Plate",placa:"Plate",plate:"Plate",escudo:"Shield",escudos:"Shield"};
const WEAP_AL={dagger:"Dagger",daggers:"Dagger",staff:"Staff",staves:"Staff",wand:"Wand",wands:"Wand",bow:"Bow",bows:"Bow",crossbow:"Crossbow",gun:"Gun",guns:"Gun",polearm:"Polearm",thrown:"Thrown",daga:"Dagger",dagas:"Dagger",baston:"Staff",bastones:"Staff",varita:"Wand",varitas:"Wand",arco:"Bow",arcos:"Bow",ballesta:"Crossbow",rifle:"Gun",escopeta:"Gun",asta:"Polearm",lanza:"Polearm",puno:"Fist Weapon",punos:"Fist Weapon",arrojadiza:"Thrown"};
const SRC=[["d","Botín"],["q","Misión"],["c","Fabricado"],["v","Vendedor"],["k","Contenedor"]];
const QN={0:"Pobre",1:"Común",2:"Poco común",3:"Raro",4:"Épico",5:"Legendario",7:"Reliquia"};
const CLASS_ES={Warrior:"Guerrero",Paladin:"Paladín",Hunter:"Cazador",Rogue:"Pícaro",Priest:"Sacerdote",Shaman:"Chamán",Mage:"Mago",Warlock:"Brujo",Druid:"Druida"};
const CLASS_COL={Warrior:"#C79C6E",Paladin:"#F58CBA",Hunter:"#ABD473",Rogue:"#FFF569",Priest:"#E8EEF7",Shaman:"#2D9CFF",Mage:"#69CCF0",Warlock:"#A991E0",Druid:"#FF8C2A"};
const CLASS_SVG={
  Warrior:'<path d="M5 19L19 5M14 5h5v5M5 5l6 6M9 15l-4 4" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/>',
  Paladin:'<path d="M12 3l7 3v5c0 5-3.2 8.4-7 10-3.8-1.6-7-5-7-10V6l7-3zm0 4v8m-3-4h6" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" fill="none"/>',
  Hunter:'<path d="M5 19c2-7 7-12 14-14M5 19l14-14M13 5h6v6" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/>',
  Rogue:'<path d="M4 20l7-7m2-2l7-7M9 5l10 10M5 9l4 4" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/>',
  Priest:'<path d="M12 3v18M6 9h12M8 15h8" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/>',
  Shaman:'<path d="M13 3L5 14h6l-1 7 9-12h-6l0-6z" stroke="currentColor" stroke-width="2" stroke-linejoin="round" fill="none"/>',
  Mage:'<path d="M12 3l2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2L12 3z" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" fill="none"/>',
  Warlock:'<path d="M12 3c4 4 6 7 6 11a6 6 0 1 1-12 0c0-2.5 1-4.8 2.8-7 .4 2 1.8 3 3.2 3-1-2.5-.5-5 0-7z" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" fill="none"/>',
  Druid:'<path d="M19 5c-7 0-13 4-13 13 0 0 2-5 7-7-3 3-4 6-4 8 6 0 10-5 10-14z" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" fill="none"/>'
};
const RACE_ES={"Human":"Humano","Orc":"Orco","Dwarf":"Enano","Night Elf":"Elfo de la noche","Undead":"No-muerto","Tauren":"Tauren","Gnome":"Gnomo","Troll":"Trol","High Order Skyborne":"Skyborne (Alta Orden)","Windshaper Skyborne":"Skyborne (Formavientos)"};
const TREE_ES={"Arms":"Armas","Fury":"Furia","Protection":"Protección","Holy":"Sagrado","Retribution":"Reprensión","Beast Mastery":"Dominio de bestias","Marksmanship":"Puntería","Survival":"Supervivencia","Assassination":"Asesinato","Combat":"Combate","Subtlety":"Sutileza","Discipline":"Disciplina","Shadow":"Sombra","Elemental":"Elemental","Enhancement":"Mejora","Restoration":"Restauración","Arcane":"Arcano","Fire":"Fuego","Frost":"Escarcha","Affliction":"Aflicción","Demonology":"Demonología","Destruction":"Destrucción","Balance":"Equilibrio","Feral Combat":"Combate feral"};
const DUAL=new Set(["Warrior","Rogue","Hunter","Shaman"]);
const PD=[
 ["head","Cabeza",["Head"],"L"],["neck","Cuello",["Neck"],"L"],["shoulder","Hombros",["Shoulder"],"L"],["back","Espalda",["Back"],"L"],["chest","Pecho",["Chest"],"L"],["shirt","Camisa",["Shirt"],"L"],["tabard","Tabardo",["Tabard"],"L"],["wrist","Muñecas",["Wrist"],"L"],
 ["hands","Manos",["Hands"],"R"],["waist","Cintura",["Waist"],"R"],["legs","Piernas",["Legs"],"R"],["feet","Pies",["Feet"],"R"],["finger1","Dedo 1",["Finger"],"R"],["finger2","Dedo 2",["Finger"],"R"],["trinket1","Abalorio 1",["Trinket"],"R"],["trinket2","Abalorio 2",["Trinket"],"R"],
 ["main","Mano derecha",["Main Hand","One-Hand","Two-Hand"],"B"],["off","Mano izquierda",["Off Hand","Shield","Held In Off-hand"],"B"],["ranged","A distancia / Reliquia",["Ranged","Thrown","Relic"],"B"]];
const PDK=Object.fromEntries(PD.map(p=>[p[0],p]));

/* ===================== IDIOMA ===================== */
const LANGS={en:"English",esMX:"Español (Latinoamérica)",esES:"Español (España)"};
const LANG=(()=>{const wn=(window.name||"").match(/wowf_lang=(\w+)/);if(wn&&LANGS[wn[1]])return wn[1];try{const l=localStorage.getItem("wowf_lang");if(l&&LANGS[l])return l;}catch{}return /^es/i.test(navigator.language||"")?"esMX":"en";})();
const EN=LANG==="en";
const WH={en:"",esMX:"mx/",esES:"es/"}[LANG];
document.documentElement.lang=EN?"en":"es";
if(EN){
  const STAT_EN={sta:"Stamina",agi:"Agility",int:"Intellect",str:"Strength",spi:"Spirit",crit:"Crit",hit:"Hit",ap:"Attack Power",sp:"Damage & Healing",heal:"Healing",sd:"Spell Damage",mp5:"Mana/5s",def:"Defense",dodge:"Dodge",parry:"Parry",block:"Block",bv:"Block Value",exp:"Expertise",haste:"Haste",rap:"Ranged AP",hp5:"Health/5s",spen:"Spell Penetration",barm:"Bonus Armor",rfire:"Fire Res.",rfrost:"Frost Res.",rnat:"Nature Res.",rsha:"Shadow Res.",rarc:"Arcane Res.",dps:"Weapon DPS",arm:"Total Armor"};
  [...STATS,...STATS2].forEach(s=>s[1]=STAT_EN[s[0]]||s[1]);
  const FX_EN={any:"Any effect",equip:"Passive (Equip)",use:"Active (Use)",thorns:"Thorns / Reflect",shield:"Shield / Absorb",proc:"Chance on hit (Proc)",heal:"Healing / Lifesteal",speed:"Speed / Movement",cc:"CC / Stun",dispel:"Immune / Dispel",resource:"Mana / Rage / Energy",buff:"Temporary buff",mitig:"Damage reduction",summon:"Summon / Pet",vs_type:"Damage vs type",ability:"Ability upgrade",wskill:"Weapon skill",prof:"Professions / Stealth"};
  ALLFX.forEach(f=>f[1]=FX_EN[f[0]]||f[1]);
  Object.assign(FXL,Object.fromEntries(ALLFX.map(f=>[f[0],f[1]])));
  ARMOR_T.forEach(a=>a[1]=a[0]==="Miscellaneous"?"Accessories":a[0]);
  WEAP_T.forEach(a=>a[1]={"One-Handed Sword":"1H Sword","Two-Handed Sword":"2H Sword","One-Handed Mace":"1H Mace","Two-Handed Mace":"2H Mace","One-Handed Axe":"1H Axe","Two-Handed Axe":"2H Axe","Miscellaneous":"Other"}[a[0]]||a[0]);
  Object.assign(TL,Object.fromEntries([...ARMOR_T.map(a=>["A:"+a[0],a[1]]),...WEAP_T.map(a=>["W:"+a[0],a[1]])]));
  Object.assign(SL,Object.fromEntries(ALLST.map(s=>[s[0],s[1]])));
  for(const k in SLOT_ES)SLOT_ES[k]=k;
  Object.assign(QN,{0:"Poor",1:"Common",2:"Uncommon",3:"Rare",4:"Epic",5:"Legendary",7:"Heirloom"});
  for(const k in CLASS_ES)CLASS_ES[k]=k; for(const k in RACE_ES)RACE_ES[k]=k; for(const k in TREE_ES)TREE_ES[k]=k;
  SRC.forEach(s=>s[1]={d:"Drop",q:"Quest",c:"Crafted",v:"Vendor",k:"Container"}[s[0]]);
  PD.forEach(p=>p[1]={head:"Head",neck:"Neck",shoulder:"Shoulders",back:"Back",chest:"Chest",shirt:"Shirt",tabard:"Tabard",wrist:"Wrists",hands:"Hands",waist:"Waist",legs:"Legs",feet:"Feet",finger1:"Ring 1",finger2:"Ring 2",trinket1:"Trinket 1",trinket2:"Trinket 2",main:"Main hand",off:"Off hand",ranged:"Ranged / Relic"}[p[0]]);
}

const D={
  "Saltar al contenido":"Skip to content","Inicio":"Home","Plano de herramientas":"Tool Overview","Abrir Mi equipo":"Open My Gear",
  "Mi equipo (Interfaz WoW)":"My Gear (WoW Interface)","Sets de armadura":"Armor Sets","Buscador de ítems":"Item Search","Árbol de talentos":"Talent Tree",
  "Explorar sets":"Browse sets","Guardar / código":"Save / code","Equipo:":"Gear:","Talentos:":"Talents:",
  "Equipado":"Equipped","ilvl prom.":"Avg ilvl","Sets activos":"Active sets","Resumen":"Overview","Defensa":"Defense","Extras":"Extras","Sets / Tal.":"Sets / Tal.",
  "Filtros":"Filters","Limpiar":"Clear","Limpiar todo":"Clear all","Nivel y acceso":"Level & access","Tipo, ranura y calidad":"Type, slot & quality",
  "Solo subasta o mis profesiones":"Auction house or my professions only","⚡ Auto-equipar":"⚡ Auto-equip","⚡ Auto-equipar personaje":"⚡ Auto-equip character",
  "⚡ Armar mi equipo":"⚡ Build my gear","1. Elige stats o efectos":"1. Choose stats or effects","2. Tu orden de prioridad":"2. Your priority order",
  "3. Nivel y reglas":"3. Level & rules","Efectos especiales":"Special effects","Más efectos especiales":"More special effects",
  "+ Sumar":"+ Add","− Quitar":"− Remove","ⓘ Ver info":"ⓘ Inspect","Inspección":"Inspection","Ver en Mi equipo":"View in My Gear",
  "Cargando base de datos…":"Loading database…","Buscador":"Search","Mi equipo":"My gear","Talentos":"Talents","Nivel":"Level","Armadura":"Armor","Armas":"Weapons","Estadísticas":"Stats","Más estadísticas":"More stats","El item debe tener":"Item must have","Todas":"All","Al menos una":"At least one","Ranura":"Slot","Calidad mínima":"Minimum quality","Cualquiera":"Any","Poco común (verde)":"Uncommon (green)","Raro (azul)":"Rare (blue)","Épico (morado)":"Epic (purple)","Legendario":"Legendary","Cómo se consigue":"How to get it","Solo lo que mi clase puede usar":"Only what my class can use","Ocultar items aún ocultos en Forever":"Hide items still hidden in Forever","Limpiar filtros":"Clear filters","Buscar":"Search","Copiar resultados":"Copy results","Cargando items…":"Loading items…","Ningún item cumple esos filtros.":"No items match those filters.","Mostrar más":"Show more","Item":"Item","Tipo":"Type","ilvl":"ilvl",
  "Quitar todo":"Remove all","Guardar / cargar código":"Save / load code","Atributos":"Attributes","Combate":"Combat","Otras estadísticas del equipo":"Other gear stats","Sets":"Sets","Vida":"Health","Maná":"Mana","Crítico físico":"Melee crit","Crítico hechizos":"Spell crit","Golpe":"Hit","Celeridad":"Haste","Defensa":"Defense","Pericia":"Expertise","Fuerza":"Strength","Agilidad":"Agility","Aguante":"Stamina","Intelecto":"Intellect","Espíritu":"Spirit","Ningún set equipado.":"No set equipped.","Ponte items para ver sus estadísticas aquí.":"Equip items to see their stats here.","Vacío":"Empty","Ocupada por arma a dos manos":"Taken by a two-handed weapon","· no usable":"· not usable",
  "Auto-equipar":"Auto-equip","Sugerido para mi clase":"Suggested for my class","Vaciar":"Clear","Armadura: cualquiera que pueda usar":"Armor: any I can wear","Armadura: la mejor de mi clase":"Armor: best for my class","Set: ignorar (cualquier pieza)":"Set: ignore (any piece)","Cualquier calidad":"Any quality","Mínimo verde":"Green or better","Mínimo azul":"Blue or better","Solo épicos":"Epics only","Incluir armas":"Include weapons","Solo rellenar casillas vacías":"Only fill empty slots","Ignorar items aún ocultos en Forever":"Ignore items still hidden in Forever","Armar mi equipo":"Build my gear","Elige al menos una estadística.":"Pick at least one stat.","Subir":"Up","Bajar":"Down","Quitar":"Remove",
  "Elegir item":"Choose item","Quitar item":"Remove item","Cerrar":"Close","Buscar por nombre…":"Search by name…","Hasta mi nivel":"Up to my level","Usable por mi clase":"Usable by my class","Calidad mín.":"Min. quality","Verde":"Green","Azul":"Blue","Morado":"Purple","No hay items para esta casilla con esos filtros.":"No items for this slot with those filters.","equipado":"equipped",
  "Guardar o cargar personaje":"Save or load character","Copiar código":"Copy code","Cargar el código pegado":"Load pasted code","Código copiado.":"Code copied.","Selecciónalo y cópialo a mano.":"Select it and copy it manually.","Personaje cargado.":"Character loaded.","Ese código no es válido.":"That code is not valid.",
  "Puntos:":"Points:","libres de":"free of","Reiniciar talentos":"Reset talents","Siguiente rango:":"Next rank:","Clic: sumar · Clic derecho: restar":"Click: add · Right-click: remove",
  "Se liga al recogerlo":"Binds when picked up","Se liga al equiparlo":"Binds when equipped","Se liga al usarlo":"Binds when used","Aún oculto en Forever: stats de Classic":"Still hidden in Forever: Classic stats","Si cambias tu equipado:":"If you swap your equipped item:","Copiar nombre (subasta)":"Copy name (auction house)","Copiar en inglés":"Copy English name","Wowhead ↗":"Wowhead ↗","No se puede equipar en ninguna casilla con tu clase.":"Your class can't equip this in any slot.","✓ Equipado":"✓ Equipped","¡Copiado!":"Copied!","No se pudo copiar":"Couldn't copy","Copiados los 500 primeros":"Copied the first 500","Error al cargar.":"Loading error.","Mejor para mi clase":"Best for my class","Nivel de objeto":"Item level","Requiere nivel":"Requires level","Clases:":"Classes:","todos los tipos":"all types","Clase":"Class","Raza":"Race","Idioma / Language":"Language","Accesorios":"Accessories","nivel mín":"min level","nivel máx":"max level","Poder de ataque":"Attack power","Tus profesiones (incluye fabricables):":"Your professions (includes craftables):","puedes fabricarlo":"you can craft it","Solo items de subasta (no ligados)":"Auction house items only (unbound)","Solo de subasta":"Auction only","No se liga (se puede comerciar)":"Does not bind (tradeable)","subasta":"auction","Mis stats":"My stats","✓ todas":"✓ all","Fijar esta pieza":"Lock this piece","Pieza fijada: «Armar mi equipo» no la cambia":"Locked: “Build my gear” won't change it","Defensa y regeneración":"Defense and regeneration","Esquivar":"Dodge","Parada":"Parry","Bloqueo":"Block","Valor de bloqueo":"Block value","Maná/5 s (sin lanzar)":"Mana/5 s (not casting)","Maná/5 s (lanzando)":"Mana/5 s (casting)","P. ataque a distancia":"Ranged attack power","Sets y talentos":"Sets and talents","Buscar set o pieza…":"Search set or piece…","Equipar las piezas que puedo usar":"Equip pieces I can use","No hay sets con esos filtros.":"No sets match those filters.","Origen desconocido":"Unknown source","Talentos que suman stats:":"Talents adding stats:","ninguno (ve a la pestaña Talentos)":"none (go to Talents)","Golpe con hechizos":"Spell hit","Daño con hechizos":"Spell damage","Sanación":"Healing","(texto de Classic, puede haber cambiado)":"(Classic text, may have changed)","DPS de arma":"Weapon DPS","Armadura total":"Total Armor","Todo hasta mi nivel":"Everything up to my level","Últimos 5":"Last 5","Últimos 10":"Last 10","El nivel «desde» es mayor que «hasta».":"“From” level is higher than “to”."
};
const P=[
  [/^Elige cómo quieres preparar tu personaje.*/,"Choose how you want to build your WoW Forever character: equip gear in an in-game style character frame, browse armor sets, search items with organized filters, or plan talents."],
  [/^Equipa las 19 casillas de tu personaje.*/,"Equip all 19 character slots, lock favorite pieces, compare slot upgrades and view live stats."],
  [/^Explora todos los sets usables.*/,"Browse sets usable by your class and level, inspect drop sources and equip them in one click."],
  [/^Busca por nombre o lenguaje natural.*/,"Search by name or natural language (“leather boots with agility”) with organized filters for stats and special effects."],
  [/^Reparte tus puntos en las 3 ramas.*/,"Distribute points across your 3 class trees and preview exact stat gains in real time."],
  [/^Toca una casilla para equipar.*/,"Click a slot to equip · use the lock icon to keep a piece fixed."],
  [/^En PC: clic izquierdo suma.*/,"On PC: left-click adds, right-click removes. On mobile or keyboard use the Add / Remove / Inspect toggle. Talents are saved per class with your gear."],
  [/^Un set aparece si.*/,"A set appears if your class can use at least 2 pieces. Set bonus text is not in the API; check in-game or on Wowhead."],
  [/^Fórmulas de WoW Forever.*/,"Calculated with WoW Forever formulas (class/race base, gear, racials and talents). Values marked “est.” below 60 are estimates."],
  [/^Buscar por nombre, set o frase:.*/,"Search by name, set or phrase: “leather boots with agility”, “epic daggers”…"],
  [/^Tu personaje se guarda en este navegador.*/,"Your character is saved in this browser. Copy this code to transfer or share it."],
  [/^(\d+) piezas equipadas$/,"$1 pieces equipped"],
  [/^(\d+) puntos disponibles$/,"$1 points available"],
  [/^Nivel (\d+)–(\d+)$/,"Level $1–$2"],[/^Nivel (\d+)$/,"Level $1"],[/^(\d+) sets( \(mostrando 200\))?$/,(m,a,b)=>`${a} sets${b?" (showing 200)":""}`],
  [/ · usables por ti: (\d+)/," · usable by you: $1"],[/ piezas( · |$)/," pieces$1"],[/^✓ (\d+) piezas equipadas$/,"✓ $1 pieces equipped"],
  [/ · niv /," · lvl "],[/^Sin requisito de nivel · contenido de nivel ~(\d+)$/,"No level requirement · level ~$1 content"],
  [/^(\d+) - (\d+) de daño$/,"$1 - $2 Damage"],[/^Velocidad (.*)$/,"Speed $1"],[/^\((.*) daño por segundo\)$/,"($1 damage per second)"],
  [/^✓ Stats confirmadas con datos en vivo de Forever( · item nuevo)?$/,(m,a)=>"✓ Stats confirmed with live Forever data"+(a?" · new item":"")],
  [/^(.*): ningún arma tiene tus stats, puse la de más DPS\.$/,"$1: no weapon has your stats, picked highest DPS."],
  [/^Buscando items de nivel (\d+) a (\d+)\.$/,"Searching items of level $1 to $2."],
  [/^Rango muy estrecho \((.*)\): habrá pocas piezas\. .*$/,"Very narrow range ($1): few pieces. Use “Everything up to my level” for best results."],
  [/^Ojo: «hasta» \((\d+)\) es mayor que tu nivel \((\d+)\).*$/,"Careful: “to” ($1) exceeds your level ($2); you won't be able to equip those pieces."],
  [/^Sin item: (.*)\. No hay piezas con (.*) entre nivel (\d+) y (\d+)(.*)\.$/,(m,a,b,c,d,e)=>`No item: ${a}. No pieces with ${b} between level ${c} and ${d}${e.replace(" con esa armadura"," with that armor")}.`],
  [/^Ordenar: (.*)$/,(m,x)=>"Sort: "+(D[x]||x)],
  [/^Requiere nivel (\d+)$/,"Requires level $1"],[/^Nivel de objeto (\d+)$/,"Item level $1"],[/^(\d+) de armadura$/,"$1 Armor"],
  [/^Rango (\d+)\/(\d+)$/,"Rank $1/$2"],[/^Requiere (\d+) puntos en (.*)$/,"Requires $1 points in $2"],[/^Requiere (.*) al máximo$/,"Requires $1 at max rank"],
  [/ armadura$/," armor"],[/ items · /," items · "],[/ · con alguna de: /," · with any of: "],[/ · con /," · with "],[/ · hasta nivel (\d+)/," · up to level $1"],
  [/^Mostrar más \((\d+) de (\d+)\)$/,"Show more ($1 of $2)"],[/^Entendí → /,"Understood → "],[/tipo: /g,"type: "],[/ \(todas\)/g," (all)"],[/ \(al menos una\)/g," (at least one)"],[/ranura: /g,"slot: "],[/calidad ≥ /g,"quality ≥ "],[/(^| · )nivel /g,"$1level "],
  [/^Elegir: /,"Choose: "],[/(\d+) items \(mostrando 300\)/,"$1 items (showing 300)"],[/^Armadura: solo /,"Armor: only "],[/^Set: /,"Set: "],[/ \((\d+) piezas\)$/," ($1 pieces)"],[/ — (\d+) piezas?$/," — $1 pieces"],[/^desde 1$/,"from 1"],[/^hasta (\d+)$/,"to $1"],[/^desde$/,"from"],[/^hasta$/,"to"],
  [/^Equipar en /,"Equip in "],[/^Clases: /,"Classes: "],[/^(\d[\d.,]*) ítems · 9 clases · WoW Forever 1\.60\.1$/,"$1 items · 9 classes · WoW Forever 1.60.1"],
  [/^Ver sets compatibles →$/,"Browse compatible sets →"],[/^Explorar base de datos →$/,"Explore item database →"],[/^Sostener mano izq\.$/,"Held in off-hand"]
];
function tr(s){const t=s.trim();if(!t)return s;if(D[t])return s.replace(t,D[t]);let r=t;for(const[re,to]of P)r=r.replace(re,to);return r===t?s:s.replace(t,r);}
function trNode(root){
  if(root.nodeType===3){const v=tr(root.nodeValue);if(v!==root.nodeValue)root.nodeValue=v;return;}
  if(root.nodeType!==1||root.tagName==="SCRIPT"||root.tagName==="STYLE")return;
  for(const a of ["placeholder","title","aria-label"])if(root.hasAttribute&&root.hasAttribute(a))root.setAttribute(a,tr(root.getAttribute(a)));
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT);let n;
  while((n=w.nextNode())){
    if(n.nodeType===3){if(n.parentNode&&(n.parentNode.tagName==="SCRIPT"||n.parentNode.tagName==="STYLE"))continue;const v=tr(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v;}
    else for(const a of ["placeholder","title","aria-label"])if(n.hasAttribute(a))n.setAttribute(a,tr(n.getAttribute(a)));
  }
}
if(EN){
  const f=document.getElementById("foot");
  if(f)f.innerHTML='Items, stats, icons, sets and names synced exclusively from the official Battle.net API for WoW Forever (<code>static-forever-us</code>, build 1.60.1). Complemented with open projects: <a href="https://github.com/gBlaku/wow-forever-kb">wow-forever-kb</a>, <a href="https://github.com/Nastyschmo/AeternumGuildLootAwarder">AeternumGuildLootAwarder</a>, <a href="https://github.com/ZHamburglar/wow-forever-icons-and-macros">wow-forever-icons-and-macros</a> and <a href="https://github.com/wowsims/forever">wowsims/forever</a>. Art © Blizzard Entertainment.';
  trNode(document.body);
  new MutationObserver(ms=>{for(const m of ms){if(m.type==="characterData")trNode(m.target);else if(m.type==="attributes"){const v=m.target.getAttribute(m.attributeName);if(v){const t=tr(v);if(t!==v)m.target.setAttribute(m.attributeName,t);}}else m.addedNodes.forEach(trNode);}}).observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:["placeholder","title","aria-label"]});
}

/* ===================== utilidades ===================== */
const PAGE=150;
let ITEMS=[],BYID=new Map(),TAL=null,CD=null,AT={cols:40,t:40};
const $=id=>document.getElementById(id);
const norm=s=>String(s??"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").trim();
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const toggle=(s,v)=>s.has(v)?s.delete(v):s.add(v);
const key=i=>(i.c?"W:":"A:")+i.t;
const PROFS=["Blacksmithing","Leatherworking","Tailoring","Engineering","Enchanting","Alchemy"];
const isAH=i=>!i.bu&&i.b!==1;
function craftable(i){const P=(CH.auto&&CH.auto.profs)||{};if(!i.S)return false;return i.S.some(e=>e[0]==="c"&&e[1]&&P[e[1]]!==undefined&&(+P[e[1]]||300)>=(e[2]||0));}
const obtainable=i=>isAH(i)||craftable(i);
const stVal=v=>Array.isArray(v)?(v[0]+v[1])/2:(v||0);
const stTxt=v=>Array.isArray(v)?`${Math.min(v[0],v[1])}–${Math.max(v[0],v[1])}`:v;
const sv=(i,k)=>k==="dps"?(i.dps||0):k==="arm"?(i.a||0):stVal(i.st[k]);
function ico(k,size,q,dotted,icn){
  if(icn)return `<span class="ico${q!=null?" bq"+q:""}" style="width:${size}px;height:${size}px;background-image:url(https://wow.zamimg.com/images/wow/icons/medium/${icn}.jpg);background-size:cover;background-position:center;${dotted?"border-style:dotted;":""}"></span>`;
  if(!k)return `<span class="ico ico-empty${q!=null?" bq"+q:""}" style="width:${size}px;height:${size}px;background-image:none;display:inline-flex;align-items:center;justify-content:center;font-size:${Math.max(10,Math.round(size*0.45))}px;color:var(--muted);${dotted?"border-style:dotted;":""}">?</span>`;
  return `<span class="ico${q!=null?" bq"+q:""}" style="width:${size}px;height:${size}px;background-size:${AT.cols*size}px auto;background-position:-${(k%AT.cols)*size}px -${Math.floor(k/AT.cols)*size}px;${dotted?"border-style:dotted;":""}"></span>`;
}
function store(k,v){try{if(v===undefined)return JSON.parse(localStorage.getItem(k));localStorage.setItem(k,JSON.stringify(v));}catch{return null;}}

let toastTimer=null;
function showToast(html,ms=3200){
  const t=$("toast");t.innerHTML=html;t.hidden=false;
  clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.hidden=true,ms);
}

/* ===================== personaje ===================== */
const CH={cls:"Mage",race:"1",lvl:60,gear:{},tal:{}};
function saveCH(){store("wowf_char",CH);}
function canUse(i,lvl=CH.lvl,cls=CH.cls){
  if(i.cl && !i.cl.split(/,\s*/).includes(cls)) return false;
  if(i.c===0){ if(i.t==="Miscellaneous"||i.t==="Cosmetic") return true;
    const a=CD.armor.find(x=>x[0]===cls&&x[1]===i.t); return !!a && a[2]<=lvl; }
  if(i.t==="Fishing Pole"||i.t==="Miscellaneous") return true;
  return CD.weap.some(x=>x[0]===cls&&x[1]===i.t);
}
function fitsSlot(i,slot,cls=CH.cls){
  const p=PDK[slot]; if(!p) return false;
  if(slot==="off"){ if(i.s==="One-Hand") return DUAL.has(cls); if(i.s==="Off Hand") return DUAL.has(cls); }
  return p[2].includes(i.s) && !(i.c===0 && i.s==="Two-Hand");
}
function slotsFor(i){return PD.filter(p=>fitsSlot(i,p[0])).map(p=>p[0]);}

/* ===================== tooltip ===================== */
const tip=$("tip");
function itemTip(i,cmp){
  const bind=i.bu?"":({0:"No se liga (se puede comerciar)",1:"Se liga al recogerlo",2:"Se liga al equiparlo",3:"Se liga al usarlo"}[i.b]||"");
  const usable=canUse(i);
  let h=`<h4 class="q${i.q}">${esc(i.n)}</h4>${i.en&&i.en!==i.n?`<div class="mu">EN: ${esc(i.en)}</div>`:""}${bind?`<div class="ln">${bind}${isAH(i)?' <span class="tag warn">subasta</span>':""}${craftable(i)?' <span class="tag ok">puedes fabricarlo</span>':""}</div>`:""}
   <div class="ln" style="display:flex;justify-content:space-between"><span>${esc(SLOT_ES[i.s]||i.s)}</span><span class="${usable?"":"red"}">${TL[key(i)]||esc(i.t)}</span></div>
   ${i.dmg?`<div class="ln" style="display:flex;justify-content:space-between"><span>${i.dmg[0]} - ${i.dmg[1]} de daño</span><span>Velocidad ${(+i.sp_).toFixed(2)}</span></div>`:""}${i.dps?`<div class="ln">(${i.dps} daño por segundo)</div>`:""}${i.a?`<div class="ln">${i.a} de armadura</div>`:""}
   ${Object.entries(i.st).map(([k,v])=>`<div class="ln">+${stTxt(v)} ${SL[k]||k}</div>`).join("")}
   ${i.e?i.e.split(" | ").map(x=>`<div class="ln eq">${esc(x)}${i.eo?' <span class="mu">(texto de Classic, puede haber cambiado)</span>':""}</div>`).join(""):""}
   ${i.set?`<div class="ln" style="color:var(--q7)">${esc(i.set)}</div>`:""}
   ${i.cl?`<div class="ln ${i.cl.split(/,\s*/).includes(CH.cls)?"":"red"}">Clases: ${esc(i.cl)}</div>`:""}
   ${i.r>1?`<div class="ln ${i.r>CH.lvl?"red":""}">Requiere nivel ${i.r}</div>`:(i.er>1?`<div class="mu ${i.er>CH.lvl?"red":""}">Sin requisito de nivel · contenido de nivel ~${i.er}</div>`:"")}
   <div class="mu">Nivel de objeto ${i.l}</div>${i.src?`<div class="mu" style="margin-top:4px">${esc(i.src)}</div>`:""}
   ${i.x?`<div class="mu" style="color:#d9bf7a">Aún oculto en Forever: stats de Classic</div>`:i.v?`<div class="mu" style="color:#6fd06f">✓ Stats confirmadas con datos en vivo de Forever${i.nw?" · item nuevo":""}</div>`:""}`;
  if(cmp){const d=diffStats(i,cmp);if(d)h+=`<div class="mu" style="margin-top:6px">Si cambias tu equipado:</div>${d}`;}
  return h;
}
function diffStats(a,b){const ks=new Set([...Object.keys(a.st),...Object.keys(b?b.st:{})]);const out=[];
  for(const k of ks){const d=Math.round(stVal(a.st[k])-stVal(b&&b.st[k]));if(d)out.push(`<div class="ln ${d>0?"up":"down"}">${d>0?"+":""}${d} ${SL[k]||k}</div>`);}return out.join("");}
function showTip(html,e){tip.innerHTML=html;tip.hidden=false;moveTip(e);}
function moveTip(e){const w=tip.offsetWidth,h=tip.offsetHeight;let x=e.clientX+16,y=e.clientY+14;if(x+w>innerWidth-8)x=e.clientX-w-16;if(y+h>innerHeight-8)y=Math.max(8,innerHeight-h-8);tip.style.left=x+"px";tip.style.top=y+"px";}
function hideTip(){tip.hidden=true;}
const isTouch=matchMedia("(hover: none)").matches;

/* ===================== MODAL DE INSPECCIÓN (reemplaza #detail flotante) ===================== */
function detail(i){
  if(!i)return;
  hideTip();
  const sl=slotsFor(i);
  $("detailTitle").textContent=i.n;
  $("detailBody").innerHTML=`
    <div class="wow-tip" style="display:flex;gap:12px;align-items:flex-start">
      ${ico(i.ic,50,i.q,i.icx,i.icn)}
      <div style="flex:1;min-width:0">${itemTip(i)}</div>
    </div>
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px;padding-top:12px;border-top:1px solid var(--line)">
      ${sl.length?sl.map(s=>`<button type="button" class="btn sm" data-eq="${s}">Equipar en ${PDK[s][1]}</button>`).join(""):`<span class="note">No se puede equipar en ninguna casilla con tu clase.</span>`}
      <button type="button" class="btn ghost sm" data-cp="${esc(i.n)}">Copiar nombre (subasta)</button>
      ${i.en&&i.en!==i.n?`<button type="button" class="btn ghost sm" data-cp="${esc(i.en)}">Copiar en inglés</button>`:""}
      <a class="btn ghost sm" href="https://www.wowhead.com/forever/${WH}item=${i.i}" target="_blank" rel="noopener">Wowhead ↗</a>
    </div>`;
  $("detailBody").querySelectorAll("[data-cp]").forEach(b=>b.onclick=async()=>{const o=b.textContent;try{await navigator.clipboard.writeText(b.dataset.cp);b.textContent="✓ "+b.dataset.cp;}catch{b.textContent=b.dataset.cp;}setTimeout(()=>b.textContent=o,2200);});
  $("detailBody").querySelectorAll("[data-eq]").forEach(b=>b.onclick=()=>{equip(b.dataset.eq,i.i);b.textContent="✓ Equipado";showToast(`✓ ${esc(i.n)} → ${esc(PDK[b.dataset.eq][1])} <a href="#equipo" style="color:var(--gold2);text-decoration:underline">${EN?"View in My Gear":"Ver en Mi equipo"}</a>`);});
  $("detailDlg").showModal();
}

/* ===================== BUSCADOR ===================== */
let shown=PAGE,lastRes=[];
const S={types:new Set(),stats:new Set(),fx:new Set(),mode:"all",slot:"",q:0,lvlMin:"",lvlMax:"",src:new Set(),hideEst:false,myLvl:false,myClass:false,ahOnly:false,name:"",sort:"l",dir:-1};
function chips(el,list,set,prefix="",icoFn=null){
  const items=icoFn?alphaSort(list):list;
  $(el).innerHTML=items.map(x=>`<button type="button" class="chip" data-v="${prefix}${x[0]}" aria-pressed="false">${icoFn?`<span class="chip-ico" aria-hidden="true">${icoFn(x[0])}</span>`:""}<span class="chip-lbl">${x[1]}</span></button>`).join("");
  $(el).onclick=e=>{const b=e.target.closest(".chip");if(!b)return;toggle(S[set],b.dataset.v);shown=PAGE;render();};
}
function closeFilterDrawer(){$("filterDrawer").classList.remove("open");$("filterBackdrop").hidden=true;}
function openFilterDrawer(){$("filterDrawer").classList.add("open");$("filterBackdrop").hidden=false;}

function buildSearch(){
  chips("armorChips",ARMOR_T,"types","A:"); chips("weapChips",WEAP_T,"types","W:");
  chips("statChips",STATS,"stats","",statIco); chips("statChips2",STATS2,"stats","",statIco); chips("fxChips",FX,"fx","",fxIco); chips("fxChips2",FX2,"fx","",fxIco); chips("srcChips",SRC,"src");
  const slots=[...new Set(ITEMS.map(i=>i.s))].sort((a,b)=>(SLOT_ES[a]||a).localeCompare(SLOT_ES[b]||b));
  $("slotSel").innerHTML=`<option value="">Todas</option>`+slots.map(s=>`<option value="${esc(s)}">${esc(SLOT_ES[s]||s)}</option>`).join("");
  $("modeSeg").onclick=e=>{const b=e.target.closest("button");if(!b)return;S.mode=b.dataset.m;shown=PAGE;render();};
  const on=(id,ev,k,f=v=>v)=>$(id).addEventListener(ev,e=>{S[k]=f(e.target.type==="checkbox"?e.target.checked:e.target.value);shown=PAGE;render();});
  on("slotSel","change","slot");on("qualSel","change","q",Number);on("lvlMin","input","lvlMin");on("lvlMax","input","lvlMax");
  on("hideEst","change","hideEst");on("ahOnly","change","ahOnly");on("myLvl","change","myLvl");on("myClass","change","myClass");
  $("searchInput").addEventListener("input",e=>{S.name=e.target.value;$("parseNote").hidden=true;shown=PAGE;render();});
  $("searchInput").addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();runCommand();}});
  $("cmdBtn").onclick=runCommand;
  $("resetBtn").onclick=resetSearch;
  $("openFiltersBtn").onclick=openFilterDrawer;
  $("closeFiltersBtn").onclick=closeFilterDrawer;
  $("filterBackdrop").onclick=closeFilterDrawer;
  $("moreBtn").onclick=()=>{shown+=PAGE;render(true);};
  $("copyBtn").onclick=copyRes;
  $("tbody").addEventListener("click",e=>{const tr=e.target.closest("tr");if(tr)detail(lastRes[+tr.dataset.ix]);});
  $("tbody").addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){const tr=e.target.closest("tr");if(tr){e.preventDefault();detail(lastRes[+tr.dataset.ix]);}}});
  $("tbody").addEventListener("mouseover",e=>{if(isTouch)return;const tr=e.target.closest("tr");if(tr){const i=lastRes[+tr.dataset.ix];const sl=slotsFor(i)[0];showTip(itemTip(i,sl?BYID.get(CH.gear[sl]):null),e);}});
  $("tbody").addEventListener("mousemove",e=>{if(!tip.hidden)moveTip(e);});
  $("tbody").addEventListener("mouseleave",hideTip);
}

function resetSearch(){
  Object.assign(S,{types:new Set(),stats:new Set(),fx:new Set(),mode:"all",slot:"",q:0,lvlMin:"",lvlMax:"",src:new Set(),hideEst:false,myLvl:false,myClass:false,ahOnly:false,name:"",sort:"l",dir:-1});
  $("searchInput").value="";$("parseNote").hidden=true;shown=PAGE;render();
}

function renderActivePills(){
  const pills=[];
  S.types.forEach(v=>pills.push([TL[v]||v,()=>{S.types.delete(v);}]));
  if(S.slot)pills.push([(EN?"Slot: ":"Ranura: ")+(SLOT_ES[S.slot]||S.slot),()=>{S.slot="";}]);
  if(S.q)pills.push([(EN?"Quality ≥ ":"Calidad ≥ ")+(QN[S.q]||S.q),()=>{S.q=0;}]);
  S.stats.forEach(k=>pills.push([SL[k]||k,()=>{S.stats.delete(k);}]));
  S.fx.forEach(k=>pills.push(["✦ "+(FXL[k]||k),()=>{S.fx.delete(k);}]));
  S.src.forEach(k=>{const f=SRC.find(x=>x[0]===k);pills.push([f?f[1]:k,()=>{S.src.delete(k);}]);});
  if(S.lvlMin!==""||S.lvlMax!=="")pills.push([(EN?"Level ":"Nivel ")+(S.lvlMin||0)+"–"+(S.lvlMax||60),()=>{S.lvlMin="";S.lvlMax="";}]);
  if(S.myClass)pills.push([EN?"Usable by my class":"Usable por mi clase",()=>{S.myClass=false;}]);
  if(S.myLvl)pills.push([(EN?"Up to level ":"Hasta nivel ")+CH.lvl,()=>{S.myLvl=false;}]);
  if(S.ahOnly)pills.push([EN?"Auction / crafts":"Subasta / profesiones",()=>{S.ahOnly=false;}]);
  if(S.hideEst)pills.push([EN?"Hide Classic-only":"Ocultar Classic",()=>{S.hideEst=false;}]);

  const tag=$("filterCountTag");
  tag.textContent=String(pills.length);tag.hidden=!pills.length;
  const wrap=$("activePills");
  if(!pills.length){wrap.hidden=true;wrap.innerHTML="";return;}
  wrap.hidden=false;
  wrap.innerHTML=pills.map(([lbl],ix)=>`<span class="apill">${esc(lbl)} <button type="button" data-rmp="${ix}" aria-label="${EN?"Remove":"Quitar"} ${esc(lbl)}">×</button></span>`).join("")+
    `<button type="button" class="btn ghost sm" id="clearPillsBtn" style="padding:3px 9px;font-size:12px">${EN?"Clear all":"Limpiar todo"}</button>`;
  wrap.querySelectorAll("[data-rmp]").forEach(b=>b.onclick=()=>{pills[+b.dataset.rmp][1]();shown=PAGE;render();});
  const cb=$("clearPillsBtn");if(cb)cb.onclick=resetSearch;
}

function syncSearch(){
  const setOn=(sel,fn)=>document.querySelectorAll(sel).forEach(b=>{const on=fn(b);b.classList.toggle("on",on);b.setAttribute("aria-pressed",String(on));});
  setOn("#armorChips .chip,#weapChips .chip",b=>S.types.has(b.dataset.v));
  setOn("#statChips .chip,#statChips2 .chip",b=>S.stats.has(b.dataset.v));
  setOn("#fxChips .chip,#fxChips2 .chip",b=>S.fx.has(b.dataset.v));
  setOn("#srcChips .chip",b=>S.src.has(b.dataset.v));
  setOn("#modeSeg button",b=>b.dataset.m===S.mode);
  $("slotSel").value=S.slot;$("qualSel").value=String(S.q);$("lvlMin").value=S.lvlMin;$("lvlMax").value=S.lvlMax;
  $("hideEst").checked=S.hideEst;$("ahOnly").checked=S.ahOnly;$("myLvl").checked=S.myLvl;$("myClass").checked=S.myClass;$("myLvlN").textContent=CH.lvl;
  if(WEAP_T.some(w=>S.types.has("W:"+w[0])))$("weapDet").open=true;
  if(S.stats.size)$("grpStats").open=true;
  if(STATS2.some(s=>S.stats.has(s[0])))$("moreStats").open=true;
  if(S.fx.size)$("grpFx").open=true;
  if(FX2.some(f=>S.fx.has(f[0])))$("moreFx").open=true;
  if(S.src.size)$("grpSrc").open=true;
  renderActivePills();
}

function filterSearch(){
  const want=[...S.stats],wantFx=[...S.fx],lmin=S.lvlMin===""?-1:+S.lvlMin,lmax=S.lvlMax===""?999:+S.lvlMax,nm=norm(S.name),srcs=[...S.src];
  const r=ITEMS.filter(i=>{
    if(S.types.size&&!S.types.has(key(i)))return false;
    if(S.slot&&i.s!==S.slot)return false;
    if(i.q<S.q)return false;
    if(i.r<lmin||i.r>lmax)return false;
    if(S.myLvl&&i.er>CH.lvl)return false;
    if(S.hideEst&&i.x)return false;
    if(S.ahOnly&&!obtainable(i))return false;
    if(S.myClass&&!canUse(i))return false;
    if(srcs.length&&!srcs.some(s=>(i.so||"").includes(s)))return false;
    if(want.length){const h=want.map(k=>sv(i,k)>0);if(S.mode==="all"?!h.every(Boolean):!h.some(Boolean))return false;}
    if(wantFx.length){const h=wantFx.map(k=>i._fx&&i._fx.has(k));if(S.mode==="all"?!h.every(Boolean):!h.some(Boolean))return false;}
    if(nm&&!i._n.includes(nm))return false;
    return true;});
  const k=(S.sort==="sum"&&!want.length)?"l":S.sort,d=S.dir;
  const v=i=>k==="sum"?want.reduce((a,s)=>a+sv(i,s),0):k==="r"?i.r:k==="l"?i.l:k==="n"?norm(i.n):sv(i,k);
  r.sort((a,b)=>{const x=v(a),y=v(b);return (x<y?-1:x>y?1:0)*d||b.l-a.l;});
  return r;
}

function statLine(i,hl){return Object.entries(i.st).map(([k,v])=>`<span class="${hl&&hl.has(k)?"hit":""}">+${stTxt(v)} ${SL[k]||k}</span>`).join("");}
function fxLine(i,hl){if(!i.e)return "";const tags=[...(i._fx||[])].filter(k=>k!=="any");const show=hl&&hl.size?tags.filter(k=>hl.has(k)):tags.slice(0,2);const list=show.length?show:["any"];return list.map(k=>`<span class="${hl&&hl.has(k)?"hit":""}" style="color:var(--ok)" title="${esc(i.e)}">✦ ${FXL[k]||"Efecto"}</span>`).join("");}

function render(more){
  if(!ITEMS.length)return; syncSearch(); const r=filterSearch(); lastRes=r; const want=[...S.stats]; const wantFx=[...S.fx];
  const cols=[["n","Item"],["t","Tipo"],["s","Ranura"],["r","Nivel"],["l","ilvl"],...want.map(k=>[k,SL[k]]),["st","Estadísticas"]];
  $("thead").innerHTML=cols.map(c=>`<th data-k="${c[0]}">${c[1]}${S.sort===c[0]?(S.dir<0?" ▾":" ▴"):""}</th>`).join("");
  $("thead").onclick=e=>{const th=e.target.closest("th");if(!th)return;const k=th.dataset.k;if(k==="t"||k==="s"||k==="st")return;if(S.sort===k)S.dir*=-1;else{S.sort=k;S.dir=k==="n"?1:-1;}render();};
  $("tbody").innerHTML=r.slice(0,shown).map((i,ix)=>`<tr data-ix="${ix}" tabindex="0">
    <td class="nm q${i.q}"><div class="nmw">${ico(i.ic,30,i.q,i.icx,i.icn)}<span>${esc(i.n)}${i.x?` <span class="tag warn">Classic</span>`:""}</span></div></td>
    <td><span class="tag">${TL[key(i)]||esc(i.t)}</span></td><td>${esc(SLOT_ES[i.s]||i.s)}</td>
    <td class="num" style="${i.er>CH.lvl?"color:var(--danger)":""}">${i.r||`<span style="color:var(--muted)" title="sin requisito">~${i.er}</span>`}</td><td class="num">${i.l}</td>
    ${want.map(k=>`<td class="num">${sv(i,k)?(k==="dps"||k==="arm"?"":"+")+sv(i,k):"<span style='color:#6b7280'>—</span>"}</td>`).join("")}
    <td class="stats">${statLine(i,S.stats)}${fxLine(i,S.fx)}${i.a?`<span>${i.a} armadura</span>`:""}${i.dps?`<span>${i.dps} DPS</span>`:""}</td></tr>`).join("");
  $("loading").hidden=true;$("tbl").hidden=!r.length;$("empty").hidden=!!r.length;$("more").hidden=r.length<=shown;
  $("moreBtn").textContent=`Mostrar más (${Math.min(shown,r.length)} de ${r.length})`;
  const tt=S.types.size?[...S.types].map(t=>TL[t]).join(" + "):"todos los tipos";
  const sx=want.length?(S.mode==="all"?" · con ":" · con alguna de: ")+want.map(k=>SL[k]).join(", "):"";
  const fxx=wantFx.length?" · efecto: "+wantFx.map(k=>FXL[k]).join(", "):"";
  $("summaryText").innerHTML=`<b>${r.length.toLocaleString(EN?"en":"es")}</b> items · ${tt}${sx}${fxx}${S.myLvl?" · hasta nivel "+CH.lvl:""}`;
  if(!more)$("tablewrap").scrollTop=0;
}

function runCommand(){
  const raw=$("searchInput").value.trim();
  if(!raw){S.name="";$("parseNote").hidden=true;shown=PAGE;render();return;}
  const t=" "+norm(raw).replace(/[,.;:!?()]/g," ")+" ";
  const has=w=>t.includes(" "+norm(w)+" ");
  const types=new Set(),stats=new Set(),fx=new Set();let slot="";
  for(const[w,a]of Object.entries(ARMOR_AL))if(has(w))types.add("A:"+a);
  for(const[w,a]of Object.entries(WEAP_AL))if(has(w))types.add("W:"+a);
  if(has("espada")||has("espadas")||has("sword")||has("swords"))["One-Handed Sword","Two-Handed Sword"].forEach(x=>types.add("W:"+x));
  if(has("maza")||has("mazas")||has("mace")||has("maces"))["One-Handed Mace","Two-Handed Mace"].forEach(x=>types.add("W:"+x));
  if(has("hacha")||has("hachas")||has("axe")||has("axes"))["One-Handed Axe","Two-Handed Axe"].forEach(x=>types.add("W:"+x));
  for(const s of ALLST)for(const al of s[2])if(has(al)){stats.add(s[0]);break;}
  for(const f of ALLFX)for(const al of f[2])if(has(al)){fx.add(f[0]);break;}
  for(const[w,s]of Object.entries(SLOT_AL))if(has(w)){slot=s;break;}
  const lv=t.match(/(?:nivel|level|lvl)\s*(\d+)(?:\s*(?:a|-|al|hasta|y|to)\s*(\d+))?/);
  const q=has("epico")||has("epicos")||has("morado")||has("epic")?4:has("raro")||has("raros")||has("azul")||has("rare")?3:has("verde")||has("uncommon")||has("green")?2:has("legendario")||has("legendary")?5:0;
  const recognized=types.size||stats.size||fx.size||slot||lv||q;
  if(!recognized){
    S.name=raw;$("parseNote").hidden=true;shown=PAGE;render();return;
  }
  S.name="";$("searchInput").value="";
  S.types=types;S.stats=stats;S.fx=fx;S.slot=slot;S.mode=/ (alguna|cualquiera|al menos una|any) /.test(t)?"any":"all";
  if(lv){S.lvlMin=lv[1];S.lvlMax=lv[2]||lv[1];}else{S.lvlMin="";S.lvlMax="";}
  S.myLvl=/ (mi nivel|puedo usar|my level) /.test(t)||S.myLvl;S.myClass=/ (mi clase|my class) /.test(t)||S.myClass;
  S.q=q;S.sort=stats.size?"sum":"l";S.dir=-1;
  const p=[];if(types.size)p.push("tipo: "+[...types].map(x=>TL[x]).join(", "));
  if(stats.size)p.push("stats: "+[...stats].map(k=>SL[k]).join(", ")+(S.mode==="all"?" (todas)":" (al menos una)"));
  if(fx.size)p.push("efectos: "+[...fx].map(k=>FXL[k]).join(", "));
  if(slot)p.push("ranura: "+SLOT_ES[slot]);if(lv)p.push("nivel "+S.lvlMin+(S.lvlMax!==S.lvlMin?"–"+S.lvlMax:""));if(S.q)p.push("calidad ≥ "+QN[S.q]);
  $("parseNote").textContent="Entendí → "+p.join(" · ");$("parseNote").hidden=false;
  shown=PAGE;render();
}
async function copyRes(){
  const txt=lastRes.slice(0,500).map(i=>`${i.n} [${TL[key(i)]||i.t}, ${SLOT_ES[i.s]||i.s}, niv ${i.r}] `+Object.entries(i.st).map(([k,v])=>`+${stTxt(v)} ${SL[k]||k}`).join(", ")+` — https://www.wowhead.com/forever/${WH}item=${i.i}`).join("\n");
  const b=$("copyBtn"),o=b.textContent;try{await navigator.clipboard.writeText(txt||"(sin resultados)");b.textContent=lastRes.length>500?"Copiados los 500 primeros":"¡Copiado!";}catch{b.textContent="No se pudo copiar";}setTimeout(()=>b.textContent=o,1600);
}

/* ===================== EQUIPO ===================== */
function equip(slot,id){
  const i=BYID.get(id); if(!i) return;
  if(slot==="main"&&i.s==="Two-Hand") delete CH.gear.off;
  if(slot==="off"){const m=BYID.get(CH.gear.main); if(m&&m.s==="Two-Hand") delete CH.gear.main;}
  CH.gear[slot]=id; saveCH(); renderGear();
}
const LOCK_ON='<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><rect x="5" y="10.5" width="14" height="10" rx="2" fill="currentColor"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><circle cx="12" cy="15.5" r="1.6" fill="#14171d"/></svg>';
const LOCK_OFF='<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><rect x="5" y="10.5" width="14" height="10" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 10.5V8a4 4 0 0 1 7.6-1.8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';

function slotHTML(p){
  const i=BYID.get(CH.gear[p[0]]);const m=BYID.get(CH.gear.main);
  const off=p[0]==="off"&&m&&m.s==="Two-Hand";
  const bad=i&&(!canUse(i)||i.r>CH.lvl);
  const lk=!!(i&&CH.locked&&CH.locked[p[0]]);
  const labelText=i?`${p[1]}: ${i.n}`:`${p[1]}: ${off?"Ocupada por arma a dos manos":"Vacío"}`;
  return `<div class="slot-wrap${off?" off":""}${lk?" locked":""}" data-slot="${p[0]}">
    <button type="button" class="slot-btn" data-slot="${p[0]}" aria-label="${esc(labelText)}">
      ${i?ico(i.ic,40,i.q,i.icx,i.icn):`<span class="slot-em" aria-hidden="true">+</span>`}
      <span class="slot-txt">
        <span class="slot-lbl" style="display:block">${p[1]}${bad?' <span style="color:var(--danger)">· no usable</span>':""}</span>
        <span class="slot-nm ${i?"q"+i.q:"slot-empty-txt"}" style="display:block">${i?esc(i.n):(off?"Ocupada por arma a dos manos":"Vacío")}</span>
      </span>
    </button>
    ${i?`<button type="button" class="lockbtn${lk?" on":""}" data-lock="${p[0]}" aria-pressed="${lk}" aria-label="${lk?"Pieza fijada: «Armar mi equipo» no la cambia":"Fijar esta pieza"}" title="${lk?"Pieza fijada: «Armar mi equipo» no la cambia":"Fijar esta pieza"}">${lk?LOCK_ON:LOCK_OFF}</button>`:""}
  </div>`;
}

function updateCharacterChrome(S){
  const eqItems=Object.values(CH.gear).map(id=>BYID.get(id)).filter(Boolean);
  const eqCount=eqItems.length;
  const avgIlvl=eqCount?Math.round(eqItems.reduce((a,i)=>a+(i.l||0),0)/eqCount):0;
  const clsName=CLASS_ES[CH.cls]||CH.cls;
  const rName=RACE_ES[raceName()]||raceName();
  const accent=CLASS_COL[CH.cls]||"#d8b25a";
  document.documentElement.style.setProperty("--cls-accent",accent);

  $("hdrEquipped").textContent=`${eqCount}/19`;
  $("hdrIlvl").textContent=avgIlvl||"—";
  $("eqCharTitle").textContent=`${clsName} · ${rName} · ${EN?"Level":"Nivel"} ${CH.lvl}`;
  $("crestCls").textContent=clsName;
  $("crestSub").textContent=`${rName} · ${EN?"Level":"Nivel"} ${CH.lvl}`;
  $("crestIcon").innerHTML=`<img src="classes/${CH.cls.toLowerCase()}.jpg" alt="${esc(clsName)}" width="44" height="44" style="width:100%;height:100%;border-radius:50%;object-fit:cover;display:block" onerror="this.outerHTML='<svg viewBox=\\'0 0 24 24\\' width=\\'42\\' height=\\'42\\'>${(CLASS_SVG[CH.cls]||CLASS_SVG.Warrior).replace(/'/g,"\\\\'")}</svg>'">`;
  const dot=document.querySelector(".cls-dot");
  if(dot)dot.innerHTML=`<img src="classes/${CH.cls.toLowerCase()}.jpg" alt="" style="width:100%;height:100%;border-radius:50%;object-fit:cover;display:block">`;
  $("kpiEq").textContent=`${eqCount} / 19`;
  $("kpiIlvl").textContent=avgIlvl||"—";
  $("hubGearMeta").textContent=`${eqCount} piezas equipadas${avgIlvl?` · ilvl ${avgIlvl}`:""}`;

  const nPrio=(CH.auto&&CH.auto.prio&&CH.auto.prio.length)||0;
  $("autoBadge").textContent=String(nPrio);
  $("autoBadge").hidden=!nPrio;

  if(S){
    $("kpiHp").textContent=S.hp.toLocaleString(EN?"en":"es");
    if(S.mana){$("kpiResLbl").textContent=EN?"Mana":"Maná";$("kpiRes").textContent=S.mana.toLocaleString(EN?"en":"es");}
    else{$("kpiResLbl").textContent=EN?"Armor":"Armadura";$("kpiRes").textContent=S.armor.toLocaleString(EN?"en":"es");}
    const se=Object.entries(S.sets);
    $("crestSets").innerHTML=se.length?se.map(([n,c])=>`<div><span class="q7">${esc(n)}</span> (${c})</div>`).join(""):"Ningún set equipado.";
  }
}

function renderGear(){
  $("colL").innerHTML=PD.filter(p=>p[3]==="L").map(slotHTML).join("");
  $("colR").innerHTML=PD.filter(p=>p[3]==="R").map(slotHTML).join("");
  $("colB").innerHTML=PD.filter(p=>p[3]==="B").map(slotHTML).join("");
  renderTotals();
}

function gearTotals(){const t={},sets={};let armor=0;
  for(const[,id]of Object.entries(CH.gear)){const i=BYID.get(id);if(!i)continue;
    for(const[k,v]of Object.entries(i.st))t[k]=(t[k]||0)+stVal(v); armor+=i.a||0; if(i.set)sets[i.set]=(sets[i.set]||0)+1;}
  return {t,armor,sets};}

function renderTotals(){
  if(!CD||!CD.classes[CH.cls])return;
  const S=computeStats();const A=S.A;
  updateCharacterChrome(S);
  const N=(v,d=2)=>{const s=(+v).toFixed(d);return EN?s:s.replace(".",",");};
  const tipTxt=parts=>esc(Object.entries(parts).filter(([,v])=>v).map(([k,v])=>`${({base:EN?"class base":"base de clase",agi:EN?"agility":"agilidad",int:EN?"intellect":"intelecto",rating:EN?"rating":"índice",racial:EN?"racial":"racial",def:EN?"defense":"defensa",tal:EN?"talents":"talentos"})[k]} ${N(v)} %`).join(" + "));
  const row=(n,v,title,tal)=>`<div class="sr"${title?` title="${title}"`:""}><span>${n}</span><span class="v">${v}${tal?` <span class="g" style="color:var(--gold2)">(${tal} tal.)</span>`:""}</span></div>`;
  $("stPrim").innerHTML=[["str","Fuerza"],["agi","Agilidad"],["sta","Aguante"],["int","Intelecto"],["spi","Espíritu"]].map(([k,n])=>{const a=A[k];
    return `<div class="sr"><span>${n}</span><span><span class="v">${a.total}</span>${a.gear?`<span class="g">(+${a.gear})</span>`:""}${a.racial?`<span class="g" style="color:#9fd6ff">(+${a.racial} racial)</span>`:""}${a.tal?`<span class="g" style="color:var(--gold2)">(+${a.tal} tal.)</span>`:""}</span></div>`;}).join("");
  const est=S.lvl<60?" (est.)":"";
  const armorRow=row("Armadura",S.armor.toLocaleString(EN?"en":"es"),esc(`${EN?"items":"objetos"} ${S.armorItems} + ${EN?"agility":"agilidad"} ×2 = ${A.agi.total*2}${S.t.barm?` + ${S.t.barm}`:""}`));
  const rows=[row("Vida",S.hp.toLocaleString(EN?"en":"es")),S.mana?row("Maná",S.mana.toLocaleString(EN?"en":"es")):"",
    armorRow,
    row("Poder de ataque",S.ap,esc(`base ${S.apBase} + ${EN?"strength":"fuerza"} ${S.apStr}${S.apAgi?` + ${EN?"agility":"agilidad"} ${S.apAgi}`:""}${S.t.ap?` + ${EN?"gear":"equipo"} ${S.t.ap}`:""}`),S.apTal?"+"+S.apTal:""),
    S.rap!==undefined?row("P. ataque a distancia",S.rap):"",
    row("Crítico físico",N(S.mcrit)+" %"+est,tipTxt(S.mcritParts),S.M.mcrit?"+"+N(S.M.mcrit)+" %":""),
    S.scrit!==undefined?row("Crítico hechizos",N(S.scrit)+" %"+est,tipTxt(S.scritParts),S.M.scrit?"+"+N(S.M.scrit)+" %":""):"",
    row("Golpe",N(S.hit)+" %"+est,"",S.M.hit?"+"+N(S.M.hit)+" %":""),S.M.shit?row("Golpe con hechizos",N(S.shit)+" %"):"",
    S.dmg?row("Daño con hechizos",S.dmg,"",S.sdT?"+"+S.sdT:""):"",S.heal?row("Sanación",S.heal,"",S.healT?"+"+S.healT:""):"",
    S.haste?row("Celeridad",N(S.haste)+" %"+est):"",S.exp?row("Pericia",N(S.exp)+" %"+est):""].join("");
  $("stCombat").innerHTML=rows;
  const resRows=[["rfire","Res. fuego"],["rfrost","Res. escarcha"],["rnat","Res. naturaleza"],["rsha","Res. sombra"],["rarc","Res. arcano"]].filter(([k])=>S.t[k]).map(([k,n])=>row(n,Math.round(S.t[k]))).join("");
  const drows=[armorRow,row("Defensa",S.defense,esc(`${S.lvl}×5${S.defense-S.lvl*5?` + ${S.defense-S.lvl*5}`:""}`),S.M.def?"+"+S.M.def:""),
    row("Esquivar",N(S.dodge)+" %",tipTxt(S.dodgeParts)+esc(` — ${N(S.dodgePerAgi,4)} % ${EN?"per agility":"por agilidad"} (${N(1/S.dodgePerAgi,1)} ${EN?"agi per 1%":"agi = 1 %"})`),S.M.dodge?"+"+N(S.M.dodge)+" %":""),
    S.canParry?row("Parada",N(S.parry)+" %",tipTxt(S.parryParts),S.M.parry?"+"+N(S.M.parry)+" %":""):"",
    S.canBlock?row("Bloqueo",N(S.block)+" %",tipTxt(S.blockParts),S.M.block?"+"+N(S.M.block)+" %":""):"",
    S.canBlock?row("Valor de bloqueo",S.blockValue,esc(`${EN?"strength":"fuerza"}/20 − 1${S.t.bv?` + ${S.t.bv}`:""}`)):"",
    S.mana?row("Maná/5 s (sin lanzar)",Math.round(S.regenOut),esc(`5 × (6,25 + ${EN?"spirit":"espíritu"} ${A.spi.total}/8)${S.t.mp5?` + mp5 ${S.t.mp5}`:""}`)):"",
    S.mana?row("Maná/5 s (lanzando)",Math.round(S.regenCast),esc(`${S.M.castRegen} % ${EN?"of spirit regen":"de la regen. por espíritu"}${S.t.mp5?` + mp5 ${S.t.mp5}`:""}`),S.M.castRegen?"+"+S.M.castRegen+" %":""):"",
    resRows].join("");
  $("stDef").innerHTML=drows;
  const t=S.t;const other=Object.entries(t).filter(([k])=>!["str","agi","sta","int","spi"].includes(k));
  $("stOther").innerHTML=other.length?other.map(([k,v])=>`<div class="sr"><span>${SL[k]||k}</span><span class="v up">+${Math.round(v)}</span></div>`).join(""):`<div class="note">Ponte items para ver sus estadísticas aquí.</div>`;
  const {fxText}=statCtx();const M=S.M;const se=Object.entries(S.sets);
  $("stSets").innerHTML=(se.length?se.map(([n,c])=>`<div style="margin-bottom:3px"><span class="q7">${esc(n)}</span> — ${c} pieza${c>1?"s":""}</div>`).join(""):"Ningún set equipado.")+
    `<div style="margin-top:10px"><b style="color:var(--gold)">Talentos que suman stats:</b>${M.items.length?M.items.map(it=>`<div class="talfx"><div><span style="color:var(--gold2);font-weight:600">${esc(it.name)}</span></div><div class="note">${esc(it.desc)}</div><div class="up" style="font-weight:600">→ ${esc(it.fx.map(f=>fxText(f,true)).join(" · "))}</div></div>`).join(""):' <span class="note">ninguno (ve a la pestaña Talentos)</span>'}</div>`;
}

/* picker */
let pkSlot=null;
function openPicker(slot){
  pkSlot=slot;const p=PDK[slot];$("pkAH").checked=false;$("pkTitle").textContent="Elegir: "+p[1];$("pkSearch").value="";
  $("pkRemove").hidden=!CH.gear[slot];
  const hasP=(CH.auto&&CH.auto.prio&&CH.auto.prio.length);
  $("pkSort").innerHTML=[...(hasP?[["prio","Mis stats"]]:[]),["auto","Mejor para mi clase"],["l","Nivel de objeto"],["r","Nivel requerido"],...ALLST.map(s=>[s[0],s[1]])].map(o=>`<option value="${o[0]}">Ordenar: ${o[1]}</option>`).join("");
  renderPicker();$("picker").showModal();$("pkSearch").focus();
}
const PRIO={Warrior:["str","sta","agi","crit","hit"],Paladin:["str","int","sta","sp","heal"],Hunter:["agi","sta","int","ap","crit","hit"],Rogue:["agi","str","sta","ap","crit","hit"],Priest:["int","spi","sta","sp","heal","mp5"],Shaman:["int","agi","str","sta","sp","heal","mp5"],Mage:["int","sta","sp","sd","crit","hit"],Warlock:["int","sta","sp","sd","crit","hit"],Druid:["int","agi","str","sta","sp","heal"]};
function score(i){const pr=PRIO[CH.cls]||[];return pr.reduce((a,k,ix)=>a+stVal(i.st[k])*(1.2-ix*0.12),0)+i.l*0.05;}
function renderPicker(){
  const nm=norm($("pkSearch").value),lv=$("pkLvl").checked,cl=$("pkCls").checked,q=+$("pkQ").value,so=$("pkSort").value;
  const ahOnly=$("pkAH").checked;
  let r=ITEMS.filter(i=>fitsSlot(i,pkSlot)&&i.q>=q&&(!ahOnly||obtainable(i))&&(!lv||i.er<=CH.lvl)&&(!cl||canUse(i))&&(!nm||i._n.includes(nm)));
  const v=so==="prio"?pRank:so==="auto"?score:so==="l"?(i=>i.l):so==="r"?(i=>i.r):(i=>sv(i,so));
  if(so==="prio"){const a=CH.auto;const lo=+a.min||1,hi=+a.max||CH.lvl;r=r.filter(i=>i.er>=lo&&i.er<=hi&&armorOk(i,a.armor)&&(!a.est||!i.x));}
  r.sort((a,b)=>v(b)-v(a)||b.l-a.l);
  const cur=BYID.get(CH.gear[pkSlot]);
  const curScore=cur?pScore(cur):0;
  const hiddenAH=ahOnly?ITEMS.filter(i=>fitsSlot(i,pkSlot)&&i.q>=q&&!obtainable(i)&&(!lv||i.er<=CH.lvl)&&(!cl||canUse(i))&&(!nm||i._n.includes(nm))).length:0;
  $("pkCount").textContent=`${r.length.toLocaleString(EN?"en":"es")} items${r.length>300?" (mostrando 300)":""}${hiddenAH?` · ${hiddenAH} ocultos por «Solo de subasta»`:""}`;
  let rk=0;
  $("pkList").innerHTML=(so==="prio"?`<div class="note" style="padding:8px 10px;border-bottom:1px solid var(--line)">Ordenado por tus stats (${CH.auto.prio.map(prioLabel).join(" + ")}) · nivel ${+CH.auto.min||1}–${+CH.auto.max||CH.lvl}.</div>`:"")+r.slice(0,300).map(i=>{
    const isCur=cur&&cur.i===i.i; if(!isCur)rk++; const ps=pScore(i);
    const mc=matchCount(i),nsel=selStats().length;const allT=so==="prio"?` <span class="tag${mc===nsel?" ok":""}">${mc===nsel?"✓ todas":mc+"/"+nsel}</span>`:"";
    const badge=so==="prio"?(isCur?`<span class="tag">equipado</span>${allT} `:`<span class="rank ${rk===2?"r2":rk===3?"r3":""}">#${rk}</span>${allT} `):"";
    const d=cur?Object.keys({...i.st,...cur.st}).map(k=>[k,Math.round(stVal(i.st[k])-stVal(cur.st[k]))]).filter(x=>x[1]&&["str","agi","sta","int","spi","sp","ap","heal","crit","hit"].includes(x[0])).slice(0,4):[];
    const sc=so==="prio"?`<div class="${ps>curScore?"up":ps<curScore?"down":""}" style="font-weight:600">+${Math.round(ps)}${cur&&!isCur?` (${ps>=curScore?"+":""}${Math.round(ps-curScore)})`:""}</div>`:"";
    return `<button type="button" class="pi${so==="prio"&&!isCur&&rk<=3?" best":""}" data-id="${i.i}">${ico(i.ic,38,i.q,i.icx,i.icn)}<div class="mid"><div class="nm q${i.q}">${badge}${esc(i.n)}${i.x?' <span class="tag warn">Classic</span>':""}${cur&&cur.i===i.i&&so!=="prio"?' <span class="tag">equipado</span>':""}</div>
     <div class="meta">${TL[key(i)]||esc(i.t)} · ${esc(SLOT_ES[i.s]||i.s)} · niv ${i.r||1} · ilvl ${i.l}</div><div class="meta stats">${statLine(i,new Set(PRIO[CH.cls]))}${i.dps?`<span>${i.dps} DPS</span>`:""}</div></div>
     <div class="delta">${sc}${d.map(([k,x])=>`<div class="${x>0?"up":"down"}">${x>0?"+":""}${x} ${SL[k]}</div>`).join("")}</div></button>`;}).join("")||`<div class="empty">No hay items para esta casilla con esos filtros.</div>`;
}

function openCodeDialog(){
  $("codeTxt").value=btoa(unescape(encodeURIComponent(JSON.stringify(CH))));
  $("codeMsg").textContent="";
  $("codeDlg").showModal();
}

function buildGear(){
  for(const id of ["colL","colR","colB"]){const el=$(id);
    el.addEventListener("click",e=>{
      const lb=e.target.closest(".lockbtn");
      if(lb){e.stopPropagation();CH.locked=CH.locked||{};const k=lb.dataset.lock;if(CH.locked[k])delete CH.locked[k];else CH.locked[k]=true;saveCH();renderGear();return;}
      const s=e.target.closest(".slot-btn");if(s){hideTip();openPicker(s.dataset.slot);}
    });
    el.addEventListener("mouseover",e=>{if(isTouch)return;const s=e.target.closest(".slot-wrap");const i=s&&BYID.get(CH.gear[s.dataset.slot]);if(i)showTip(itemTip(i),e);else hideTip();});
    el.addEventListener("mousemove",e=>{if(!tip.hidden)moveTip(e);});el.addEventListener("mouseleave",hideTip);
  }
  $("statTabs").onclick=e=>{
    const b=e.target.closest("button");if(!b)return;
    const t=b.dataset.st;
    $("statTabs").querySelectorAll("button").forEach(x=>{const on=x.dataset.st===t;x.classList.toggle("on",on);x.setAttribute("aria-selected",String(on));});
    document.querySelectorAll("[data-sp]").forEach(p=>p.hidden=p.dataset.sp!==t);
  };
  $("pkList").addEventListener("click",e=>{const p=e.target.closest(".pi");if(!p)return;equip(pkSlot,+p.dataset.id);$("picker").close();hideTip();});
  $("pkList").addEventListener("mouseover",e=>{if(isTouch)return;const p=e.target.closest(".pi");if(p)showTip(itemTip(BYID.get(+p.dataset.id),BYID.get(CH.gear[pkSlot])),e);});
  $("pkList").addEventListener("mousemove",e=>{if(!tip.hidden)moveTip(e);});$("pkList").addEventListener("mouseleave",hideTip);
  ["pkSearch","pkLvl","pkCls","pkQ","pkSort","pkAH"].forEach(id=>$(id).addEventListener(id==="pkSearch"?"input":"change",renderPicker));
  $("pkClose").onclick=()=>{$("picker").close();hideTip();};
  $("pkRemove").onclick=()=>{delete CH.gear[pkSlot];if(CH.locked)delete CH.locked[pkSlot];saveCH();renderGear();$("picker").close();};
  $("gearClear").onclick=()=>{const L=CH.locked||{};for(const s of Object.keys(CH.gear))if(!L[s])delete CH.gear[s];saveCH();renderGear();showToast(EN?"Unlocked gear removed":"Equipo desbloqueado retirado");};
  $("codeBtn").onclick=openCodeDialog;
  $("codeBtnTop").onclick=openCodeDialog;
  $("codeCopy").onclick=async()=>{try{await navigator.clipboard.writeText($("codeTxt").value);$("codeMsg").textContent="Código copiado.";}catch{$("codeTxt").select();$("codeMsg").textContent="Selecciónalo y cópialo a mano.";}};
  $("codeLoad").onclick=()=>{try{const o=JSON.parse(decodeURIComponent(escape(atob($("codeTxt").value.trim()))));if(!o.cls||!o.gear)throw 0;Object.assign(CH,o);saveCH();syncChar();renderAll();$("codeMsg").textContent="Personaje cargado.";}catch{$("codeMsg").textContent="Ese código no es válido.";}};
  $("autoBannerClose").onclick=()=>$("autoBanner").hidden=true;
}

/* ===================== ORÍGENES Y EFECTOS EN EL IDIOMA ELEGIDO ===================== */
let SRC_EN={n:{},q:{},o:{},k:{},f:{}},SRC_L=null;
const ZL=z=>(!EN&&SRC_L&&SRC_L.z[z])||z;
const SRCN=(k,id)=>{const n=(!EN&&SRC_L&&SRC_L[k]&&SRC_L[k][id])||SRC_EN[k][id]||"";return !EN&&/^World drop$/i.test(n)?"Botín mundial":n;};
const REPL={4:["Neutral","Neutral"],5:["Friendly","Amistoso"],6:["Honored","Honorable"],7:["Revered","Reverenciado"],8:["Exalted","Exaltado"]};
function srcText(i){
  if(!i.S)return i.src||"";
  const L=EN?{d:"Drop",q:"Quest",v:"Vendor",o:"Object",k:"Container",c:"Crafted",r:"Reputation",p:"PvP",w:"Drop",lvl:"level",rec:"recipe"}:{d:"Botín",q:"Misión",v:"Vendedor",o:"Objeto",k:"Contenedor",c:"Fabricado",r:"Reputación",p:"JcJ",w:"Botín",lvl:"nivel",rec:"receta"};
  return i.S.map(e=>{const k=e[0];
    if(k==="d"){const n=SRCN("n",e[1]);const lv=e[3]?(e[3]===e[4]||!e[4]?e[3]:e[3]+"-"+e[4]):"";const parts=[lv?L.lvl+" "+lv:"",ZL(e[2]),e[5]?(e[5].toLocaleString(EN?"en":"es")+" %"):""].filter(Boolean);const wd=/^World drop$/i.test(SRC_EN.n[e[1]]||"");return `${wd?(EN?"World drop":"Botín mundial"):L.d+": "+n}${parts.length?" ("+parts.join(", ")+")":""}`;}
    if(k==="q"){const fac=e[3]?({Alliance:EN?"Alliance":"Alianza",Horde:EN?"Horde":"Horda",Both:EN?"both factions":"ambas facciones"}[e[3]]||ZL(e[3])):"";const z=[ZL(e[2]),fac].filter(Boolean).join(", ");return `${L.q}: ${SRCN("q",e[1])}${z?" ("+z+")":""}`;}
    if(k==="v")return `${L.v}: ${SRCN("n",e[1])}${e[2]?" ("+ZL(e[2])+")":""}`;
    if(k==="o")return `${L.o}: ${SRCN("o",e[1])}${e[5]?" ("+e[5].toLocaleString(EN?"en":"es")+" %)":""}`;
    if(k==="k")return `${L.k}: ${SRCN("k",e[1])}`;
    if(k==="c")return `${L.c}${e[1]?": "+ZL(e[1])+(e[2]?" "+e[2]:""):""}${e[3]?" ("+L.rec+")":""}`;
    if(k==="r")return `${L.r}: ${SRCN("f",e[1])}${REPL[e[2]]?" ("+REPL[e[2]][EN?0:1]+")":""}`;
    if(k==="w")return `${L.w}: ${ZL(e[1])}${e[2]?" ("+ZL(e[2])+")":""}`;
    if(k==="p")return L.p;return "";}).join("; ");
}
const SCH={Shadow:"Sombras",Fire:"Fuego",Frost:"Escarcha",Nature:"Naturaleza",Arcane:"Arcano",Holy:"Sagrado"};
const EFF=[
 [/^Equip: Increases damage and healing done by magical spells and effects by up to (\d+)\.$/,"Equipar: Aumenta hasta $1 p. el daño y la sanación de los hechizos y efectos mágicos."],
 [/^Equip: Increases healing done by spells and effects by up to (\d+)\.$/,"Equipar: Aumenta hasta $1 p. la sanación de los hechizos y efectos."],
 [/^Equip: Restores (\d+) mana per (\d+) sec\.$/,"Equipar: Restaura $1 p. de maná cada $2 s."],
 [/^Equip: Restores (\d+) health per (\d+) sec\.$/,"Equipar: Restaura $1 p. de salud cada $2 s."],
 [/^Equip: \+(\d+) Attack Power\.$/,"Equipar: +$1 p. de poder de ataque."],
 [/^Equip: \+(\d+) Attack Power against (Undead|Beasts|Demons)\.$/,(m,a,b)=>`Equipar: +${a} p. de poder de ataque contra ${({Undead:"no-muertos",Beasts:"bestias",Demons:"demonios"})[b]}.`],
 [/^Equip: \+(\d+) ranged Attack Power\.$/,"Equipar: +$1 p. de poder de ataque a distancia."],
 [/^Equip: Improves your chance to get a critical strike with melee attacks by (\d+)%\.$/,"Equipar: Mejora un $1% tu probabilidad de asestar un golpe crítico con ataques cuerpo a cuerpo."],
 [/^Equip: Improves your chance to get a critical strike by (\d+)%\.$/,"Equipar: Mejora un $1% tu probabilidad de asestar un golpe crítico."],
 [/^Equip: Improves your chance to get a critical strike with spells by (\d+)%\.$/,"Equipar: Mejora un $1% tu probabilidad de conseguir un golpe crítico con hechizos."],
 [/^Equip: Improves your chance to hit by (\d+)%\.$/,"Equipar: Mejora un $1% tu probabilidad de golpear."],
 [/^Equip: Improves your chance to hit with spells by (\d+)%\.$/,"Equipar: Mejora un $1% tu probabilidad de golpear con hechizos."],
 [/^Equip: Increased Defense \+(\d+)\.$/,"Equipar: Defensa aumentada +$1."],
 [/^Equip: Increased (Daggers|Swords|Axes|Maces|Bows|Guns|Crossbows|Staves|Fist Weapons|Two-handed Swords|Two-handed Axes|Two-handed Maces|Polearms) \+(\d+)\.$/,(m,a,b)=>`Equipar: ${({Daggers:"Dagas",Swords:"Espadas",Axes:"Hachas",Maces:"Mazas",Bows:"Arcos",Guns:"Armas de fuego",Crossbows:"Ballestas",Staves:"Bastones","Fist Weapons":"Armas de puño","Two-handed Swords":"Espadas de dos manos","Two-handed Axes":"Hachas de dos manos","Two-handed Maces":"Mazas de dos manos",Polearms:"Armas de asta"})[a]} aumentado +${b}.`],
 [/^Equip: Run speed increased slightly\.$/,"Equipar: Velocidad de carrera aumentada ligeramente."],
 [/^Equip: Increases your chance to dodge an attack by (\d+)%\.$/,"Equipar: Aumenta un $1% tu probabilidad de esquivar un ataque."],
 [/^Equip: Increases your chance to parry an attack by (\d+)%\.$/,"Equipar: Aumenta un $1% tu probabilidad de parar un ataque."],
 [/^Equip: Increases your chance to block attacks with a shield by (\d+)%\.$/,"Equipar: Aumenta un $1% tu probabilidad de bloquear ataques con un escudo."],
 [/^Equip: Increases the block value of your shield by (\d+)\.$/,"Equipar: Aumenta $1 p. el valor de bloqueo de tu escudo."],
 [/^Equip: Increases damage done by (Shadow|Fire|Frost|Nature|Arcane|Holy) spells and effects by up to (\d+)\.$/,(m,a,b)=>`Equipar: Aumenta hasta ${b} p. el daño de los hechizos y efectos de ${SCH[a]}.`],
 [/^Equip: Increases your effective stealth detection level by (\d+)\.$/,"Equipar: Aumenta $1 p. tu nivel efectivo de detección de sigilo."],
 [/^Equip: Increases your effective stealth level by (\d+)\.$/,"Equipar: Aumenta $1 p. tu nivel efectivo de sigilo."],
 [/^Equip: Increases the speed of your Ghost Wolf ability by (\d+)%\.$/,"Equipar: Aumenta un $1% la velocidad de tu habilidad Lobo fantasmal."],
 [/^Equip: Increases the damage absorbed by your Mana Shield by (\d+)\.$/,"Equipar: Aumenta $1 p. el daño absorbido por tu Escudo de maná."],
 [/^Chance on hit: Sends a shadowy bolt at the enemy causing (\d+) Shadow damage\.$/,"Probabilidad al golpear: Lanza una descarga de sombras al enemigo que inflige $1 p. de daño de Sombras."],
 [/^Chance on hit: Blasts a target for (\d+) (Shadow|Fire|Frost|Nature|Arcane|Holy) damage\.$/,(m,a,b)=>`Probabilidad al golpear: Inflige ${a} p. de daño de ${SCH[b]} a un objetivo.`],
 [/^Chance on hit: Wounds the target causing them to bleed for (\d+) damage over (\d+) sec\.$/,"Probabilidad al golpear: Hiere al objetivo y le provoca un sangrado de $1 p. de daño durante $2 s."],
 [/^Chance on hit: Wounds the target for (\d+) damage\.$/,"Probabilidad al golpear: Hiere al objetivo e inflige $1 p. de daño."],
 [/^Chance on hit: Poisons target for (\d+) Nature damage every (\d+) sec for (\d+) sec\.$/,"Probabilidad al golpear: Envenena al objetivo e inflige $1 p. de daño de Naturaleza cada $2 s durante $3 s."],
 [/^Chance on hit: Hurls a fiery ball that causes (\d+) Fire damage and an additional (\d+) damage over (\d+) sec\.$/,"Probabilidad al golpear: Arroja una bola ígnea que inflige $1 p. de daño de Fuego y $2 p. adicionales durante $3 s."],
 [/^Chance on hit: Stuns target for (\d+) sec\.$/,"Probabilidad al golpear: Aturde al objetivo durante $1 s."],
 [/^Chance on hit: Steals (\d+) life from target enemy\.$/,"Probabilidad al golpear: Roba $1 p. de vida al enemigo."],
 [/^Use: Restores (\d+) mana\.$/,"Uso: Restaura $1 p. de maná."],
 [/^Use: Absorbs (\d+) physical damage\. Lasts (\d+) sec\.$/,"Uso: Absorbe $1 p. de daño físico. Dura $2 s."],
 [/^Use: Dispels all Immobilizing, Slowing and Stun effects\.$/,"Uso: Disipa todos los efectos de inmovilización, ralentización y aturdimiento."],
 [/^Use: Dispels all Charm, Fear and Polymorph effects\.$/,"Uso: Disipa todos los efectos de embelesamiento, miedo y polimorfia."],
 [/^Use: Learn Relic$/,"Uso: Aprender reliquia"],
 [/^Equip: /,"Equipar: "],[/^Use: /,"Uso: "],[/^Chance on hit: /,"Probabilidad al golpear: "],[/^Efecto: /,"Efecto: "]];
function effText(line){if(EN)return line.replace(/^Efecto: /,"Effect: ");for(const[re,to]of EFF){if(re.test(line))return line.replace(re,to);}return line;}

let TES={};
const tName=(t,cls=CH.cls)=>(!EN&&TES[cls+"|"+t.name])?TES[cls+"|"+t.name][0]:t.name;
function tDesc(t,d,cls=CH.cls){const tr=!EN&&TES[cls+"|"+t.name];if(!tr||!d)return d||"";const nums=d.match(/\d+(?:\.\d+)?/g)||[];return tr[1].replace(/\{(\d+)\}/g,(m,i)=>nums[+i]!==undefined?nums[+i].replace(".",","):"?");}

/* ===================== BONOS DE TALENTOS ===================== */
function talentFx(d){const fx=[];let x;const S={Stamina:"sta",Intellect:"int",Strength:"str",Agility:"agi",Spirit:"spi"};
  const add=(k,v,s)=>fx.push([k,s||null,v]);
  if((x=d.match(/^Increases your (?:total )?(Stamina|Intellect|Strength|Agility|Spirit) by (\d+)%/)))add("pct",+x[2],S[x[1]]);
  if((x=d.match(/Increases your armor value from items by (\d+)%/)))add("armorItems",+x[1]);
  if((x=d.match(/^Increases your Parry chance by (\d+)%/)))add("parry",+x[1]);
  if((x=d.match(/^Increases your (?:chance to dodge|dodge chance|Dodge chance) by (?:an additional )?(\d+)%/i)))add("dodge",+x[1]);
  if((x=d.match(/^Increases your critical strike chance with all attacks(?: and Poisons)? by (\d+)%/)))add("mcrit",+x[1]);
  if((x=d.match(/^Increases your critical strike chance with spells and melee attacks by (\d+)%/))||(x=d.match(/^Improves your chance to get a critical strike with all spells and attacks by (\d+)%/))){add("mcrit",+x[1]);add("scrit",+x[1]);}
  if((x=d.match(/^Improves your chance to get a critical strike with melee attacks by (\d+)%/)))add("mcrit",+x[1]);
  if((x=d.match(/^Increases the damage done by your spells by \d+% and your critical strike chance by (\d+)%/)))add("scrit",+x[1]);
  if((x=d.match(/^(?:Improves|Increases) your (?:chance to hit|hit chance) by (\d+)%/i)))add("hit",+x[1]);
  else if((x=d.match(/improves your chance to hit by (\d+)%/)))add("hit",+x[1]);
  if((x=d.match(/^Improves your chance to hit with all spells by (\d+)%/)))add("shit",+x[1]);
  if((x=d.match(/increases your maximum health by (\d+)%/i))||(x=d.match(/^Increases your total Health by (\d+)%/)))add("hp",+x[1]);
  if((x=d.match(/increases your maximum Mana by (\d+)%/)))add("mana",+x[1]);
  if((x=d.match(/Increases your spell damage and healing by up to (\d+)% of your Intellect/)))add("spInt",+x[1]);
  if((x=d.match(/Increases your spell healing by up to (\d+)% of your total Spirit and your spell damage by up to (\d+)% of your total Spirit/))){add("healSpi",+x[1]);add("sdSpi",+x[2]);}
  if((x=d.match(/increases your spell healing by (\d+)% of your Intellect/)))add("healInt",+x[1]);
  if((x=d.match(/^Increases your spell damage by up to (\d+)% of your Intellect/)))add("sdInt",+x[1]);
  if((x=d.match(/Increases your Armor by an amount equal to (\d+)% of your Intellect/)))add("armInt",+x[1]);
  if((x=d.match(/Increases your Attack Power by (?:an amount equal to )?(\d+)% of your Intellect/)))add("apInt",+x[1]);
  if((x=d.match(/^Increases your chance to Block attacks with your shield by (\d+)%/)))add("block",+x[1]);
  if((x=d.match(/^Increases your Defense Skill by (\d+)/)))add("def",+x[1]);
  if((x=d.match(/Allows (\d+)% of your Mana regeneration to continue while casting/)))add("castRegen",+x[1]);
  if(/^Gives a chance to parry enemy melee attacks/.test(d))add("canParry",1);
  return fx;}
function talentMods(){
  const m={pct:{},armorItems:0,parry:0,dodge:0,mcrit:0,scrit:0,hit:0,shit:0,block:0,hp:0,mana:0,spInt:0,healInt:0,sdInt:0,healSpi:0,sdSpi:0,armInt:0,apInt:0,def:0,castRegen:0,canParry:0,list:[],eff:[],items:[]};
  const C=TAL&&TAL.classes[CH.cls];if(!C)return m;const st=(CH.tal||{})[CH.cls]||{};
  C.trees.forEach((tr,ti)=>tr.talents.forEach(t=>{const c=st[ti+"|"+t.name]||0;if(!c)return;const d=t.desc[c-1]||"";const fx=talentFx(d);
    for(const[k,s,v]of fx){if(k==="pct")m.pct[s]=(m.pct[s]||0)+v;else m[k]+=v;}
    if(fx.length){const nm=tName(t)+" "+c+"/"+t.max;m.list.push(nm);m.eff.push([nm,tDesc(t,d)]);m.items.push({name:nm,desc:tDesc(t,d),fx});}
  }));
  return m;
}
function statCtx(){
  const S0=computeStats();const M=S0.M;
  const fmt=v=>EN?String(v):String(v).replace(".",",");
  const LBL=EN?{str:"Strength",agi:"Agility",sta:"Stamina",int:"Intellect",spi:"Spirit",hp:"health",mana:"mana",armor:"armor",mcrit:"melee crit",scrit:"spell crit",hit:"hit",shit:"spell hit",dodge:"dodge",parry:"parry",block:"block",def:"defense",dmg:"spell damage",heal:"healing",dh:"spell damage and healing",ap:"attack power",rap:"ranged AP",regen:"mana per 5 s",cast:"of mana regen while casting"}:
    {str:"fuerza",agi:"agilidad",sta:"aguante",int:"intelecto",spi:"espíritu",hp:"vida",mana:"maná",armor:"armadura",mcrit:"crítico físico",scrit:"crítico con hechizos",hit:"golpe",shit:"golpe con hechizos",dodge:"esquivar",parry:"parada",block:"bloqueo",def:"defensa",dmg:"daño con hechizos",heal:"sanación",dh:"daño y sanación con hechizos",ap:"poder de ataque",rap:"P. ataque a distancia",regen:"maná cada 5 s",cast:"de la regeneración de maná mientras lanzas"};
  const fxText=([k,s,v],applied)=>{
    if(k==="pct"){const cv=applied===true?v:(+applied||0);const without=computeStats(cv?{[s]:-cv}:{}),with_=(v===cv)?S0:computeStats({[s]:v-cv});
      const g=with_.A[s].total-without.A[s].total;const ex=[];
      const dd=(key,lbl,dec)=>{const x=(with_[key]||0)-(without[key]||0);if(Math.abs(x)>=(dec?0.005:0.5))ex.push(`+${dec?fmt(x.toFixed(2))+" %":Math.round(x)} ${lbl}`);};
      dd("hp",LBL.hp);dd("mana",LBL.mana);dd("ap",LBL.ap);dd("rap",LBL.rap);dd("mcrit",LBL.mcrit,1);dd("scrit",LBL.scrit,1);dd("dodge",LBL.dodge,1);dd("armor",LBL.armor);dd("regenOut",LBL.regen);dd("dmg",LBL.dmg);dd("heal",LBL.heal);dd("blockValue",EN?"block value":"valor de bloqueo");
      return `+${g} ${LBL[s]}${ex.length?" ("+ex.join(", ")+")":""}`;}
    const int=S0.A.int.total,spi=S0.A.spi.total;
    if(k==="armorItems"){const ga=gearTotals().armor;return ga?`+${Math.round(ga*v/100)} ${LBL.armor}`:(EN?`+${v}% of gear armor (equip items to see it)`:`+${v} % de la armadura del equipo (ponte items para verlo)`);}
    if(k==="hp"){const b=S0.hp/(1+M.hp/100);return `+${Math.round(b*v/100)} ${LBL.hp}`;}
    if(k==="mana"){const b=S0.mana/(1+M.mana/100);return `+${Math.round(b*v/100)} ${LBL.mana}`;}
    if(k==="spInt")return `+${Math.round(int*v/100)} ${LBL.dh}`;
    if(k==="healInt")return `+${Math.round(int*v/100)} ${LBL.heal}`;
    if(k==="sdInt")return `+${Math.round(int*v/100)} ${LBL.dmg}`;
    if(k==="healSpi")return `+${Math.round(spi*v/100)} ${LBL.heal}`;
    if(k==="sdSpi")return `+${Math.round(spi*v/100)} ${LBL.dmg}`;
    if(k==="armInt")return `+${Math.round(int*v/100)} ${LBL.armor}`;
    if(k==="apInt")return `+${Math.round(int*v/100)} ${LBL.ap}`;
    if(k==="def")return `+${v} ${LBL.def} (+${fmt((v*0.04).toFixed(2))} % ${LBL.dodge}${S0.canParry?", "+LBL.parry:""}${S0.canBlock?", "+LBL.block:""})`;
    if(k==="castRegen")return S0.mana?`${v} % ${LBL.cast} (≈ +${Math.round(S0.regenSpi*v/100)} ${LBL.regen})`:`${v} % ${LBL.cast}`;
    if(k==="canParry")return EN?"enables parry (5% base)":"permite parar (5 % base)";
    return `+${v} % ${LBL[k]||k}`;};
  return {fxText,M};
}

/* ===================== MOTOR DE ESTADÍSTICAS ===================== */
const F={
  baseDodge:{Paladin:0.7,Priest:3,Shaman:1.7,Mage:3.2,Warlock:2,Druid:0.9},
  basePhysCrit:{Paladin:0.7,Priest:3,Shaman:1.7,Mage:3.2,Warlock:2,Druid:0.9},
  baseSpellCrit:{Paladin:3.5,Hunter:3.6,Priest:0.8,Shaman:2.3,Mage:0.2,Warlock:1.7,Druid:1.8},
  apPerStr:{Warrior:2,Paladin:2,Shaman:2,Druid:2,Hunter:1,Rogue:1,Priest:1,Mage:1,Warlock:1},
  apPerAgi:{Hunter:1,Rogue:1},
  baseAP:(c,l)=>({Warrior:l*3-20,Paladin:l*3-20,Hunter:l*2-20,Rogue:l*2-20,Shaman:l*2-20,Druid:-20}[c]??-10),
  canParry:new Set(["Warrior","Paladin","Rogue","Hunter"]),
};
function raceName(){const r=CD&&CD.races[CH.race];return r?r.name:"";}
function computeStats(extraPct){
  const cls=CH.cls,lvl=Math.max(1,Math.min(60,CH.lvl));const L=CD.classes[cls].levels[lvl-1];const R=CD.races[CH.race]||{};const race=raceName();
  const {t,armor:gearArmor,sets}=gearTotals();const M=talentMods();
  const rf=lvl>=60?1:Math.max(lvl-8,2)/52;
  const RT=k=>CD.rating[k]*rf;
  const raceMul={spi:race==="Human"?1.1:1};
  const base=k=>(L[k]||0)+(R[k]||0), pre=k=>base(k)+(t[k]||0);
  const pctT=k=>(M.pct[k]||0)+((extraPct&&extraPct[k])||0);
  const fin=k=>Math.floor(pre(k)*(raceMul[k]||1)*(1+pctT(k)/100));
  const noTal=k=>Math.floor(pre(k)*(raceMul[k]||1));
  const A={};["str","agi","sta","int","spi"].forEach(k=>A[k]={base:base(k),gear:t[k]||0,racial:Math.floor(pre(k)*(raceMul[k]||1))-pre(k),tal:fin(k)-noTal(k),total:fin(k)});
  const str=A.str.total,agi=A.agi.total,sta=A.sta.total,int=A.int.total,spi=A.spi.total;
  const S={A,L,lvl,rf,cls,race,t,sets,M};
  S.hp=Math.round((L.hp+10*sta-180)*(race==="Tauren"?1.05:1)*(1+M.hp/100));
  S.mana=L.mana?Math.round((L.mana+15*int-280)*(race==="Gnome"&&["Priest","Mage","Warlock"].includes(cls)?1.05:1)*(1+M.mana/100)):0;
  S.armorItems=Math.round(gearArmor*(1+M.armorItems/100));S.armor=S.armorItems+(t.barm||0)+agi*2+Math.round(int*M.armInt/100);
  S.apBase=F.baseAP(cls,lvl);S.apStr=str*(F.apPerStr[cls]||1);S.apAgi=agi*(F.apPerAgi[cls]||0);S.apTal=Math.round(int*M.apInt/100);
  S.ap=Math.max(0,S.apBase+S.apStr+S.apAgi+(t.ap||0)+S.apTal);
  if(cls==="Hunter")S.rap=Math.max(0,lvl*2-10+agi*2+(t.ap||0)+(t.rap||0));
  const critR=(t.crit||0)/RT("crit"),human=race==="Human"?1:0;
  S.mcritParts={base:F.basePhysCrit[cls]||0,agi:agi*L.critPerAgi,rating:critR,racial:human,tal:M.mcrit};
  S.mcrit=Object.values(S.mcritParts).reduce((a,b)=>a+b,0);
  if(L.critPerInt||F.baseSpellCrit[cls]){S.scritParts={base:F.baseSpellCrit[cls]||0,int:int*L.critPerInt,rating:critR,racial:human,tal:M.scrit};S.scrit=Object.values(S.scritParts).reduce((a,b)=>a+b,0);}
  S.hit=(t.hit||0)/RT("hit")+M.hit;S.shit=S.hit+M.shit;S.haste=(t.haste||0)/RT("haste");S.exp=(t.exp||0)/RT("expertise");
  const defPts=(t.def||0)/RT("defense")+M.def;S.defense=Math.round(lvl*5+defPts);const defAv=defPts*0.04;
  const dpa=L.critPerAgi*(cls==="Rogue"||cls==="Hunter"?2:1);
  S.dodgeParts={base:F.baseDodge[cls]||0,agi:agi*dpa,racial:race==="Night Elf"?1:0,rating:(t.dodge||0)/RT("dodge"),def:defAv,tal:M.dodge};
  S.dodge=Object.values(S.dodgeParts).reduce((a,b)=>a+b,0);S.dodgePerAgi=dpa;
  S.canParry=F.canParry.has(cls)||M.canParry>0;
  if(S.canParry){S.parryParts={base:5,rating:(t.parry||0)/RT("parry"),def:defAv,tal:M.parry};S.parry=Object.values(S.parryParts).reduce((a,b)=>a+b,0);}
  const off=BYID.get(CH.gear.off);S.canBlock=!!(off&&off.t==="Shield");
  if(S.canBlock){S.blockParts={base:5,rating:(t.block||0)/RT("block"),def:defAv,tal:M.block};S.block=Object.values(S.blockParts).reduce((a,b)=>a+b,0);
    S.blockValue=Math.floor(Math.max(0,str*0.05-1)+(t.bv||0));}
  const spT=Math.round(int*M.spInt/100);S.healT=Math.round(int*M.healInt/100+spi*M.healSpi/100)+spT;S.sdT=Math.round(int*M.sdInt/100+spi*M.sdSpi/100)+spT;
  S.dmg=(t.sp||0)+(t.sd||0)+S.sdT;S.heal=(t.sp||0)+(t.heal||0)+S.healT;
  if(S.mana){S.regenSpi=5*(6.25+spi/8);S.regenOut=S.regenSpi+(t.mp5||0);S.regenCast=S.regenSpi*Math.min(M.castRegen,100)/100+(t.mp5||0);}
  return S;
}

/* ===================== AUTO-EQUIPAR ===================== */
const ARMOR_MAIN=["Cloth","Leather","Mail","Plate"];
function autoCfg(){CH.auto=Object.assign({prio:[],min:"",max:"",armor:"any",set:"",q:0,weap:true,empty:false,est:false,ah:false,profs:{}},CH.auto||{});return CH.auto;}
function selStats(){return autoCfg().prio;}
const prioIco=k=>k.startsWith("fx:")?fxIco(k.slice(3)):statIco(k);
const prioLabel=k=>k.startsWith("fx:")?(FXL[k.slice(3)]||k.slice(3)):(SL[k]||k);
const prioHas=(i,k)=>k.startsWith("fx:")?!!(i._fx&&i._fx.has(k.slice(3))):sv(i,k)>0;
function matchCount(i){return selStats().filter(k=>prioHas(i,k)).length;}
function pScore(i){const sel=selStats();let s=0;for(let ix=0;ix<sel.length;ix++){const k=sel[ix];const w=1+(sel.length-ix)*0.015;s+=(k.startsWith("fx:")?(prioHas(i,k)?50:0):sv(i,k)*(k==="arm"?0.1:1))*w;}return s;}
function otherSum(i){const sel=new Set(selStats());return Object.entries(i.st).filter(([k])=>!sel.has(k)).reduce((a,[,v])=>a+stVal(v),0);}
function pRank(i){return matchCount(i)*1e6+pScore(i)*100+otherSum(i)+i.l*0.01;}
function armorOk(i,mode){
  if(i.c!==0||!ARMOR_MAIN.includes(i.t)||i.s==="Back"||mode==="any")return true;
  if(mode==="best"){const best=ARMOR_MAIN.filter(t=>{const a=CD.armor.find(x=>x[0]===CH.cls&&x[1]===t);return a&&a[2]<=CH.lvl;}).pop();return i.t===best;}
  return i.t===mode;}
function autoPool(){const a=autoCfg();const lo=+a.min||1,hi=Math.min(+a.max||CH.lvl,60);
  return ITEMS.filter(i=>canUse(i)&&(!a.ah||obtainable(i))&&i.er>=lo&&i.er<=hi&&i.q>=a.q&&(!a.est||!i.x)&&armorOk(i,a.armor));}
function availableSets(){const m={};for(const i of autoPool()){if(!i.set)continue;(m[i.set]=m[i.set]||new Set()).add(i.s);}
  return Object.entries(m).filter(([,s])=>s.size>=2).map(([n,s])=>[n,s.size]).sort((a,b)=>a[0].localeCompare(b[0]));}

function renderAuto(){
  const a=autoCfg();
  $("apChips").innerHTML=alphaSort(ALLST).map(s=>`<button type="button" class="chip${a.prio.includes(s[0])?" on":""}" data-k="${s[0]}" aria-pressed="${a.prio.includes(s[0])}" title="${esc(s[1])}"><span class="chip-ico" aria-hidden="true">${statIco(s[0])}</span><span class="chip-lbl">${s[1]}</span></button>`).join("");
  $("apFxChips").innerHTML=alphaSort(ALLFX).map(f=>`<button type="button" class="chip${a.prio.includes("fx:"+f[0])?" on":""}" data-k="fx:${f[0]}" aria-pressed="${a.prio.includes("fx:"+f[0])}" title="${esc(f[1])}"><span class="chip-ico" aria-hidden="true">${fxIco(f[0])}</span><span class="chip-lbl">${f[1]}</span></button>`).join("");
  $("apList").innerHTML=a.prio.length?a.prio.map((k,ix)=>`<li><span class="p">#${ix+1}</span><span class="n" title="${esc(prioLabel(k))}"><span class="chip-ico" aria-hidden="true">${prioIco(k)}</span><span class="chip-lbl">${prioLabel(k)}</span></span><button type="button" data-up="${ix}" title="Subir" aria-label="Subir" ${ix===0?"disabled":""}>↑</button><button type="button" data-dn="${ix}" title="Bajar" aria-label="Bajar" ${ix===a.prio.length-1?"disabled":""}>↓</button><button type="button" data-rm="${ix}" title="Quitar" aria-label="Quitar">✕</button></li>`).join(""):`<li class="note" style="background:none;border-style:dashed">${EN?"Pick stats or effects on the left.":"Elige stats o efectos en el paso 1."}</li>`;
  $("apMin").value=a.min;$("apMax").value=a.max;$("apMin").placeholder="desde 1";$("apMax").placeholder="hasta "+CH.lvl;
  {const lo=+a.min||1,hi=Math.min(+a.max||CH.lvl,60);const rr=hi-lo;
   document.querySelectorAll("#apRange .chip").forEach(b=>b.classList.toggle("on",(b.dataset.r==="all"&&lo===1&&hi===CH.lvl)||(b.dataset.r!=="all"&&lo===Math.max(1,CH.lvl-(+b.dataset.r)+1)&&hi===CH.lvl)));
   $("apRangeTxt").innerHTML=lo>hi?'<span style="color:var(--danger)">El nivel «desde» es mayor que «hasta».</span>':(hi>CH.lvl?`<span style="color:var(--danger)">Ojo: «hasta» (${hi}) es mayor que tu nivel (${CH.lvl}); no podrás usar esas piezas.</span>`:rr<3?`<span style="color:#e0b85a">Rango muy estrecho (${lo}–${hi}): habrá pocas piezas. Usa «Todo hasta mi nivel».</span>`:`Buscando items de nivel ${lo} a ${hi}.`);}
  $("apArmor").innerHTML=[["any","Armadura: cualquiera que pueda usar"],["best","Armadura: la mejor de mi clase"],...ARMOR_MAIN.filter(t=>CD.armor.some(x=>x[0]===CH.cls&&x[1]===t&&x[2]<=CH.lvl)).map(t=>[t,"Armadura: solo "+TL["A:"+t]])].map(o=>`<option value="${o[0]}">${o[1]}</option>`).join("");
  $("apArmor").value=a.armor; if($("apArmor").value!==a.armor){a.armor="any";$("apArmor").value="any";}
  const sets=availableSets(); if(a.set&&!sets.some(s=>s[0]===a.set))a.set="";
  $("apSet").innerHTML=`<option value="">Set: ignorar (cualquier pieza)</option>`+sets.map(([n,c])=>`<option value="${esc(n)}">Set: ${esc(n)} (${c} piezas)</option>`).join("");
  $("apSet").value=a.set;$("apQ").value=String(a.q);$("apWeap").checked=a.weap;$("apEmpty").checked=a.empty;$("apEst").checked=a.est;$("apAH").checked=a.ah;$("apProfBox").hidden=!a.ah;
  $("apProfs").innerHTML=PROFS.map(pn=>{const on=a.profs[pn]!==undefined;return `<label class="ck"><input type="checkbox" data-prof="${pn}"${on?" checked":""}> <span style="min-width:96px">${esc(ZL(pn))}</span>${on?`<input type="number" data-skill="${pn}" min="1" max="300" value="${a.profs[pn]||300}" style="width:70px;padding:3px 6px" aria-label="${esc(ZL(pn))}">`:""}</label>`;}).join("");
  $("autoBadge").textContent=String(a.prio.length);$("autoBadge").hidden=!a.prio.length;
}

function autoEquip(){
  const a=autoCfg();
  if(!a.prio.length){$("apMsg").innerHTML='<span style="color:var(--danger)">Elige al menos una estadística.</span>';return;}
  const lo=+a.min||1,hi=Math.min(+a.max||CH.lvl,60);
  const pool=autoPool();
  const fbPool=a.q>0?ITEMS.filter(i=>canUse(i)&&(!a.ah||obtainable(i))&&i.er>=lo&&i.er<=hi&&(!a.est||!i.x)&&armorOk(i,a.armor)):pool;
  const fbWide=ITEMS.filter(i=>canUse(i)&&(!a.ah||obtainable(i))&&i.er<=hi&&(!a.est||!i.x)&&armorOk(i,a.armor));
  const LK=CH.locked||{};const isL=s=>LK[s]&&CH.gear[s];const used=new Set(Object.keys(LK).filter(isL).map(s=>CH.gear[s]));const pick={};
  const candFrom=(src,slot)=>src.filter(i=>fitsSlot(i,slot)&&!used.has(i.i));
  const onlyFx=selStats().length>0&&selStats().every(k=>k.startsWith("fx:"));
  const best=(list,pref)=>{let b=null,bs=-1;for(const i of list){if(onlyFx&&matchCount(i)<selStats().length)continue;const s=pRank(i)+(pref&&i.set===pref?1e9:0);if(s>bs){bs=s;b=i;}}return b&&(matchCount(b)>0||(a.set&&b.set===a.set))?b:null;};
  const bestWithFallback=(slot)=>{
    let b=best(candFrom(pool,slot),a.set);
    if(b)return{item:b,fb:false};
    b=best(candFrom(fbPool,slot),a.set)||best(candFrom(fbWide,slot),a.set);
    return b?{item:b,fb:true}:{item:null,fb:false};
  };
  const slots=PD.map(p=>p[0]).filter(s=>!["main","off","ranged"].includes(s)||a.weap).filter(s=>!(a.empty&&CH.gear[s])).filter(s=>!isL(s));
  const lockedMain=isL("main")?BYID.get(CH.gear.main):null,lockedOff=isL("off");
  const byDps=list=>list.filter(i=>i.dps).sort((x,y)=>y.dps-x.dps)[0]||null;
  const dpsPicked=[],fbSlots=[];
  for(const s of slots){if(["main","off"].includes(s))continue;
    let{item:b,fb}=bestWithFallback(s);
    if(!b&&s==="ranged"&&!onlyFx){b=byDps(candFrom(pool,s))||byDps(candFrom(fbPool,s))||byDps(candFrom(fbWide,s));if(b)dpsPicked.push(PDK[s][1]);}
    if(b){pick[s]=b;used.add(b.i);if(fb)fbSlots.push(PDK[s][1]);}
  }
  if(a.weap&&lockedMain&&lockedMain.s!=="Two-Hand"&&!lockedOff&&slots.includes("off")){
    const{item:o,fb}=bestWithFallback("off");if(o){pick.off=o;if(fb)fbSlots.push(PDK.off[1]);}
  }else if(a.weap&&!lockedMain&&!(a.empty&&(CH.gear.main||CH.gear.off))){
    const pickWeap=(src)=>{
      const mains=candFrom(src,"main").filter(i=>!(lockedOff&&i.s==="Two-Hand"));
      const two=best(mains.filter(i=>i.s==="Two-Hand"),a.set);
      const one=best(mains.filter(i=>i.s!=="Two-Hand"),a.set);
      let off=null;if(one&&!lockedOff){used.add(one.i);off=best(candFrom(src,"off"),a.set);used.delete(one.i);}
      const wv=i=>i?(matchCount(i)===selStats().length?1e6:0)+pScore(i)*100+otherSum(i)+(a.set&&i.set===a.set?1e9:0):0;
      const s2=two?wv(two):-1,s1=one?(wv(one)+(off?pScore(off)*100+otherSum(off):0)):0;
      return{two,one,off,s2,s1,mains};
    };
    let w=pickWeap(pool),wFb=false;
    if(!w.two&&!w.one){w=pickWeap(fbPool);wFb=true;if(!w.two&&!w.one)w=pickWeap(fbWide);}
    if(w.two&&w.s2>=w.s1){pick.main=w.two;delete CH.gear.off;if(wFb)fbSlots.push(PDK.main[1]);}
    else{
      if(w.one){pick.main=w.one;if(wFb)fbSlots.push(PDK.main[1]);}
      if(w.off){pick.off=w.off;if(wFb)fbSlots.push(PDK.off[1]);}
      else if(w.one&&!lockedOff){const{item:o,fb}=bestWithFallback("off");if(o){pick.off=o;if(fb)fbSlots.push(PDK.off[1]);}}
    }
    if(!pick.main&&!onlyFx){const d=byDps(w.mains)||byDps(candFrom(fbPool,"main"))||byDps(candFrom(fbWide,"main"));if(d){pick.main=d;dpsPicked.push(PDK.main[1]);if(d.s==="Two-Hand")delete CH.gear.off;}}
  }
  if(!a.empty)for(const s of slots)if(!pick[s])delete CH.gear[s];
  if(pick.main&&pick.main.s==="Two-Hand"&&!lockedOff)delete CH.gear.off;
  for(const[s,i]of Object.entries(pick))CH.gear[s]=i.i;
  const nLocked=Object.keys(LK).filter(isL).length;
  saveCH();renderGear();
  const n=Object.keys(pick).length,tot=Object.values(pick).reduce((x,i)=>x+pScore(i),0);const nAll=Object.values(pick).filter(i=>matchCount(i)===selStats().length).length;
  const setN=a.set?Object.values(pick).filter(i=>i.set===a.set).length:0;
  const twoH=(pick.main&&pick.main.s==="Two-Hand")||(lockedMain&&lockedMain.s==="Two-Hand");
  let setOut="";if(a.set&&a.ah){const miss=ITEMS.filter(i=>i.set===a.set&&canUse(i)&&!obtainable(i)&&!Object.values(CH.gear).includes(i.i));
    if(miss.length)setOut=`<div style="color:#e0b85a;margin-top:4px">${EN?"Not from auction house":"No están en subasta"}: ${miss.map(i=>`<b>${esc(i.n)}</b>`).join(", ")}.</div>`;}
  const emptyS=slots.filter(s=>!pick[s]&&!["shirt","tabard"].includes(s)&&!(s==="off"&&twoH)).map(s=>PDK[s][1]);
  const summaryHTML=`<b>⚡ ${EN?"Done":"Listo"}: ${n} ${EN?"pieces equipped":"piezas equipadas"}</b>${nLocked?` (${nLocked} ${EN?"locked":"fijadas"})`:""} · ${nAll} ${EN?"matching all":"con todo lo elegido"}${!onlyFx?` · +${tot.toFixed(0)}`:""}${a.set?` · ${setN} ${EN?"of":"de"} ${esc(a.set)}`:""}.`+
    setOut+(fbSlots.length?`<div style="color:#e0b85a;margin-top:4px">${EN?"Fallback to recommended for your stats in":"Sin pieza con el filtro estricto; se aplicó recomendada para tus stats en"}: ${fbSlots.join(", ")}.</div>`:"")+(dpsPicked.length?`<div class="note" style="margin-top:4px">${dpsPicked.join(", ")}: ningún arma tiene tus stats, puse la de más DPS.</div>`:"")+(emptyS.length?`<div style="color:#e0b85a;margin-top:4px">Sin item: ${emptyS.join(", ")} (nivel ${lo}–${hi}).</div>`:"");
  $("apMsg").innerHTML=summaryHTML;
  $("autoBannerTxt").innerHTML=summaryHTML;
  $("autoBanner").hidden=false;
  if($("autoDlg").open)$("autoDlg").close();
  if(location.hash!=="#equipo")location.hash="#equipo";
  showToast(`⚡ ${n} ${EN?"pieces equipped":"piezas equipadas"}`);
  return summaryHTML;
}

function buildAuto(){
  autoCfg();
  const openAuto=()=>{renderAuto();$("apMsg").textContent="";$("autoDlg").showModal();};
  $("openAutoBtn").onclick=openAuto;
  $("hubAutoBtn").onclick=openAuto;
  $("apTabSeg").onclick=e=>{
    const b=e.target.closest("button");if(!b)return;
    const isFx=b.dataset.at==="fx";
    $("apTabStats").hidden=isFx;$("apTabFx").hidden=!isFx;
    $("apTabSeg").querySelectorAll("button").forEach(x=>{const on=x===b;x.classList.toggle("on",on);x.setAttribute("aria-pressed",String(on));});
  };
  const togPrio=e=>{const b=e.target.closest(".chip");if(!b)return;const p=CH.auto.prio,k=b.dataset.k;const ix=p.indexOf(k);ix>=0?p.splice(ix,1):p.push(k);saveCH();renderAuto();};
  $("apChips").onclick=togPrio; $("apFxChips").onclick=togPrio;
  $("apList").onclick=e=>{const b=e.target.closest("button");if(!b)return;const p=CH.auto.prio;
    if(b.dataset.up!==undefined){const i=+b.dataset.up;if(i>0)[p[i-1],p[i]]=[p[i],p[i-1]];}
    if(b.dataset.dn!==undefined){const i=+b.dataset.dn;if(i<p.length-1)[p[i+1],p[i]]=[p[i],p[i+1]];}
    if(b.dataset.rm!==undefined){p.splice(+b.dataset.rm,1);}saveCH();renderAuto();};
  $("apSuggest").onclick=()=>{CH.auto.prio=[...(PRIO[CH.cls]||[])];saveCH();renderAuto();};
  $("apClear").onclick=()=>{CH.auto.prio=[];saveCH();renderAuto();};
  const set=(id,k,f,ev="change")=>$(id).addEventListener(ev,e=>{CH.auto[k]=f(e.target);saveCH();if(k!=="set")renderAuto();});
  set("apMin","min",t=>t.value,"change");set("apMax","max",t=>t.value,"change");set("apArmor","armor",t=>t.value);set("apSet","set",t=>t.value);
  set("apQ","q",t=>+t.value);set("apWeap","weap",t=>t.checked);set("apEmpty","empty",t=>t.checked);set("apEst","est",t=>t.checked);set("apAH","ah",t=>t.checked);
  $("apProfs").addEventListener("change",e=>{const c=e.target.closest("[data-prof]"),s=e.target.closest("[data-skill]");const P=CH.auto.profs;
    if(c){if(c.checked)P[c.dataset.prof]=300;else delete P[c.dataset.prof];}
    if(s){P[s.dataset.skill]=Math.max(1,Math.min(300,+s.value||300));}
    saveCH();renderAuto();});
  $("apGo").onclick=autoEquip;
  $("apRange").onclick=e=>{const b=e.target.closest(".chip");if(!b)return;const r=b.dataset.r;CH.auto.max="";CH.auto.min=r==="all"?"":String(Math.max(1,CH.lvl-(+r)+1));saveCH();renderAuto();};
  renderAuto();
}

/* ===================== TALENTOS ===================== */
let talMode="add";
function talState(){CH.tal[CH.cls]=CH.tal[CH.cls]||{};return CH.tal[CH.cls];}
const tk=(ti,t)=>ti+"|"+t.name;
function treePts(ti){const st=talState();return TAL.classes[CH.cls].trees[ti].talents.reduce((a,t)=>a+(st[tk(ti,t)]||0),0);}
function totalPts(){return TAL.classes[CH.cls].trees.reduce((a,_,ti)=>a+treePts(ti),0);}
const maxPts=()=>Math.max(0,CH.lvl-9);
function findT(ti,name){return TAL.classes[CH.cls].trees[ti].talents.find(t=>t.name===name);}
function canAdd(ti,t){const st=talState();const c=st[tk(ti,t)]||0;if(c>=t.max||totalPts()>=maxPts())return false;
  if(treePts(ti)<(t.row-1)*5)return false;if(t.req){const r=findT(ti,t.req);if(r&&(st[tk(ti,r)]||0)<r.max)return false;}return true;}
function validTree(ti){const st=talState();const ts=TAL.classes[CH.cls].trees[ti].talents;
  for(const t of ts){const c=st[tk(ti,t)]||0;if(!c)continue;
    const below=ts.filter(x=>x.row<t.row).reduce((a,x)=>a+(st[tk(ti,x)]||0),0);if(below<(t.row-1)*5)return false;
    if(t.req){const r=findT(ti,t.req);if(r&&(st[tk(ti,r)]||0)<r.max)return false;}}return true;}
function canRemove(ti,t){const st=talState(),k=tk(ti,t);if(!st[k])return false;st[k]--;const ok=validTree(ti);st[k]++;return ok;}
function clickTal(ti,name,rem){const t=findT(ti,name),st=talState(),k=tk(ti,t);
  if(rem){if(canRemove(ti,t)){st[k]--;if(!st[k])delete st[k];}}else if(canAdd(ti,t))st[k]=(st[k]||0)+1;
  saveCH();renderTalents();renderTotals();}

function talStatsHTML(ti,t,c){
  const {fxText}=statCtx();const cur=c?talentFx(t.desc[c-1]||""):[];
  const line=r=>{const fx=talentFx(t.desc[r-1]||"");if(!fx.length)return null;
    return fx.map(f=>{const cv=(cur.find(x=>x[0]===f[0]&&x[1]===f[1])||[0,0,0])[2];return f[0]==="pct"?fxText(f,cv):fxText(f,false);}).join(" · ");};
  const mx=line(t.max);
  if(!mx)return `<div class="mu" style="margin-top:6px">${EN?"No fixed stats (ability, conditional or utility effect).":"No suma estadísticas fijas (efecto de habilidad, condicional o de utilidad)."}</div>`;
  const rows=[];
  if(c)rows.push([EN?`Gives you now (${c}/${t.max})`:`Ahora te aporta (${c}/${t.max})`,line(c),"#6fd06f"]);
  if(c<t.max)rows.push([EN?`With rank ${c+1}`:`Con el rango ${c+1}`,line(c+1),"#9fd6ff"]);
  if(c+1<t.max)rows.push([EN?`At max (${t.max}/${t.max})`:`Al máximo (${t.max}/${t.max})`,mx,"#f0d48a"]);
  return `<div style="margin-top:7px;padding-top:6px;border-top:1px solid #333">${rows.map(([a,b,col])=>`<div class="ln" style="font-size:12.5px"><span class="mu">${a}:</span> <b style="color:${col}">${esc(b)}</b></div>`).join("")}</div>`;
}
function talTip(ti,t){const c=talState()[tk(ti,t)]||0;
  return `<h4 style="color:var(--gold2)">${esc(tName(t))}</h4>${!EN&&tName(t)!==t.name?`<div class="mu">EN: ${esc(t.name)}</div>`:""}<div class="mu">Rango ${c}/${t.max}</div>
   ${c?`<div class="ln eq" style="margin-top:4px">${esc(tDesc(t,t.desc[c-1]))}</div>`:""}
   ${c<t.max?`<div class="mu" style="margin-top:6px">${c?"Siguiente rango:":""}</div><div class="ln">${esc(tDesc(t,t.desc[c]||t.desc[0]))}</div>`:""}
   ${talStatsHTML(ti,t,c)}
   ${t.row>1&&treePts(ti)<(t.row-1)*5?`<div class="ln red" style="margin-top:4px">Requiere ${(t.row-1)*5} puntos en ${esc(TREE_ES[TAL.classes[CH.cls].trees[ti].name]||"")}</div>`:""}
   ${t.req?`<div class="ln ${(talState()[tk(ti,findT(ti,t.req)||{name:""})]||0)>=(findT(ti,t.req)||{max:0}).max?"":"red"}">Requiere ${esc(findT(ti,t.req)?tName(findT(ti,t.req)):t.req)} al máximo</div>`:""}`;}

function openTalInspect(ti,t){
  $("detailTitle").textContent=tName(t);
  $("detailBody").innerHTML=`<div class="wow-tip">${talTip(ti,t)}</div>
    <div style="display:flex;gap:8px;margin-top:14px;padding-top:12px;border-top:1px solid var(--line)">
      <button type="button" class="btn sm" id="tiAdd">+ Sumar</button>
      <button type="button" class="btn ghost sm" id="tiRem">− Quitar</button>
    </div>`;
  $("tiAdd").onclick=()=>{clickTal(ti,t.name,false);openTalInspect(ti,t);};
  $("tiRem").onclick=()=>{clickTal(ti,t.name,true);openTalInspect(ti,t);};
  if(!$("detailDlg").open)$("detailDlg").showModal();
}

function drawTalentArrows(){
  const C=TAL&&TAL.classes[CH.cls];if(!C)return;const st=talState();
  document.querySelectorAll(".tgrid").forEach(g=>{
    g.querySelectorAll(".arrow").forEach(a=>a.remove());
    const ti=+g.dataset.ti;
    C.trees[ti].talents.filter(t=>t.req).forEach(t=>{const r=findT(ti,t.req);if(!r)return;
      const a=g.querySelector(`.tal[data-n="${CSS.escape(r.name)}"]`),b=g.querySelector(`.tal[data-n="${CSS.escape(t.name)}"]`);if(!a||!b)return;
      const ar=a.offsetTop+48,br=b.offsetTop,ax=a.offsetLeft+22,bx=b.offsetLeft+22;const ok=(st[tk(ti,r)]||0)>=r.max;
      if(ax===bx){const d=document.createElement("div");d.className="arrow"+(ok?" ok":"");d.style.cssText=`left:${ax}px;top:${ar}px;height:${Math.max(4,br-ar)}px`;g.appendChild(d);}
      else{const d=document.createElement("div");d.className="arrow"+(ok?" ok":"");const y=a.offsetTop+22;d.style.cssText=`left:${Math.min(ax,bx)+24}px;top:${y}px;height:4px;width:${Math.abs(bx-ax)-48}px`;g.appendChild(d);}
    });
  });
}

function renderTalents(){
  const C=TAL&&TAL.classes[CH.cls];if(!C)return;const st=talState();
  const left=maxPts()-totalPts();
  const split=C.trees.map((tr,ti)=>treePts(ti)).join(" / ");
  $("tTotal").textContent=maxPts();$("tLeft").textContent=left;
  $("tSplit").textContent=split;$("hdrTal").textContent=split;
  $("hubTalMeta").textContent=`${left} puntos disponibles`;
  $("trees").innerHTML=C.trees.map((tr,ti)=>{
    const cells=tr.talents.map(t=>{const c=st[tk(ti,t)]||0;const cls=c>=t.max?"max":c?"part":canAdd(ti,t)?"avail":"";
      return `<button type="button" class="tal ${cls}" data-ti="${ti}" data-n="${esc(t.name)}" style="grid-row:${t.row};grid-column:${t.col}" aria-label="${esc(tName(t))} ${c}/${t.max}">${ico(t.ic,46)}<span class="rk">${c}/${t.max}</span></button>`;}).join("");
    return `<div class="tree"><h3><span>${esc(TREE_ES[tr.name]||tr.name)} <span class="note" style="font-family:Inter">(${esc(tr.name)})</span></span><span>${treePts(ti)} <button type="button" class="btn ghost sm" data-rt="${ti}" aria-label="Reiniciar ${esc(TREE_ES[tr.name]||tr.name)}">↺</button></span></h3><div class="tgrid" data-ti="${ti}">${cells}</div></div>`;}).join("");
  drawTalentArrows();
  document.querySelectorAll("[data-rt]").forEach(b=>b.onclick=()=>{const ti=+b.dataset.rt;C.trees[ti].talents.forEach(t=>delete st[tk(ti,t)]);saveCH();renderTalents();renderTotals();});
}
function buildTalents(){
  const tr=$("trees");
  tr.addEventListener("click",e=>{
    const d=e.target.closest(".tal");if(!d)return;
    const ti=+d.dataset.ti,t=findT(ti,d.dataset.n);
    if(talMode==="info"){openTalInspect(ti,t);return;}
    clickTal(ti,d.dataset.n,talMode==="rem");
    if(!isTouch)showTip(talTip(ti,t),e);
  });
  tr.addEventListener("contextmenu",e=>{const d=e.target.closest(".tal");if(d){e.preventDefault();clickTal(+d.dataset.ti,d.dataset.n,true);if(!isTouch)showTip(talTip(+d.dataset.ti,findT(+d.dataset.ti,d.dataset.n)),e);}});
  tr.addEventListener("mouseover",e=>{if(isTouch)return;const d=e.target.closest(".tal");if(d)showTip(talTip(+d.dataset.ti,findT(+d.dataset.ti,d.dataset.n)),e);else hideTip();});
  tr.addEventListener("mousemove",e=>{if(!tip.hidden)moveTip(e);});tr.addEventListener("mouseleave",hideTip);
  $("talModeSeg").onclick=e=>{
    const b=e.target.closest("button");if(!b)return;
    talMode=b.dataset.tm;
    $("talModeSeg").querySelectorAll("button").forEach(x=>{const on=x===b;x.classList.toggle("on",on);x.setAttribute("aria-pressed",String(on));});
  };
  $("tReset").onclick=()=>{CH.tal[CH.cls]={};saveCH();renderTalents();renderTotals();};
  let rz=null;window.addEventListener("resize",()=>{clearTimeout(rz);rz=setTimeout(()=>{if(!$("v-talentos").hidden)drawTalentArrows();},120);});
}
function trimTalents(){for(const cls of Object.keys(CH.tal)){const C=TAL.classes[cls];if(!C)continue;const st=CH.tal[cls];
  let tot=Object.values(st).reduce((a,b)=>a+b,0);const mx=Math.max(0,CH.lvl-9);
  if(tot>mx){const all=C.trees.flatMap((tr,ti)=>tr.talents.map(t=>[ti,t])).sort((a,b)=>b[1].row-a[1].row);
    for(const[ti,t]of all){const k=tk(ti,t);while(st[k]&&tot>mx){st[k]--;tot--;}if(!st[k])delete st[k];}}}}

/* ===================== SETS ===================== */
let SETS=null;const SS={armor:new Set(),use:true,lvl:false,q:""};
function buildSetIndex(){const m={};for(const i of ITEMS){if(!i.set)continue;(m[i.set]=m[i.set]||[]).push(i);}
  SETS=Object.entries(m).map(([n,ps])=>{ps.sort((a,b)=>PD.findIndex(p=>p[2].includes(a.s))-PD.findIndex(p=>p[2].includes(b.s)));
    const types=[...new Set(ps.map(i=>i.c===0&&ARMOR_MAIN.includes(i.t)?i.t:(i.c?"Weapon":"Misc")))];
    return {n,ps,types,lo:Math.min(...ps.map(i=>i.er)),hi:Math.max(...ps.map(i=>i.er)),q:Math.max(...ps.map(i=>i.q))};}).filter(s=>s.ps.length>=2);}
function where(i){if(!i.src)return "Origen desconocido";return i.src.split("; ")[0];}
function renderSets(){
  if(!SETS)buildSetIndex();
  $("setArmor").innerHTML=[...ARMOR_MAIN.map(t=>[t,TL["A:"+t]]),["Misc",EN?"Accessories":"Accesorios/armas"]].map(([k,n])=>`<button type="button" class="chip${SS.armor.has(k)?" on":""}" data-k="${k}" aria-pressed="${SS.armor.has(k)}">${n}</button>`).join("");
  const nm=norm(SS.q);
  const list=SETS.map(s=>({s,usable:s.ps.filter(i=>canUse(i)&&(!SS.lvl||i.er<=CH.lvl))})).filter(({s,usable})=>{
    if(SS.use&&usable.length<2)return false;
    if(SS.lvl&&s.lo>CH.lvl)return false;
    if(SS.armor.size&&!s.types.some(t=>SS.armor.has(t==="Weapon"?"Misc":t)))return false;
    if(nm&&!norm(s.n+" "+s.ps.map(i=>i.n+" "+i.en).join(" ")).includes(nm))return false;return true;})
   .sort((a,b)=>b.s.hi-a.s.hi||a.s.n.localeCompare(b.s.n));
  $("setCount").textContent=`${list.length} sets${list.length>200?" (mostrando 200)":""}`;
  $("setList").innerHTML=list.slice(0,200).map(({s,usable})=>{const us=new Set(usable.map(i=>i.i));
    const tt=s.types.map(t=>t==="Weapon"?(EN?"Weapons":"Armas"):t==="Misc"?(EN?"Accessories":"Accesorios"):TL["A:"+t]).join(" / ");
    return `<div class="setcard"><h3><span class="q${s.q}">${esc(s.n)}</span><span class="note">${s.lo===s.hi?"Nivel "+s.hi:"Nivel "+s.lo+"–"+s.hi}</span></h3>
     <div class="meta">${tt} · ${s.ps.length} piezas${us.size<s.ps.length?` · usables por ti: ${us.size}`:""}</div>
     <div style="flex:1">${s.ps.map(i=>`<button type="button" class="sp${us.has(i.i)?"":" no"}" data-id="${i.i}">${ico(i.ic,32,i.q,i.icx,i.icn)}<span class="t"><span class="nm q${i.q}" style="display:block">${esc(i.n)}</span><span class="wh" style="display:block">${esc(SLOT_ES[i.s]||i.s)} · niv ${i.r>1?i.r:"~"+i.er} · ${esc(where(i))}</span></span></button>`).join("")}</div>
     <div class="row" style="margin-top:10px"><button type="button" class="btn sm" data-eqset="${esc(s.n)}">Equipar las piezas que puedo usar</button></div></div>`;}).join("")||`<div class="empty">No hay sets con esos filtros.</div>`;
}
function buildSets(){
  $("setArmor").onclick=e=>{const b=e.target.closest(".chip");if(!b)return;toggle(SS.armor,b.dataset.k);renderSets();};
  $("setSearch").oninput=e=>{SS.q=e.target.value;renderSets();};
  $("setUse").onchange=e=>{SS.use=e.target.checked;renderSets();};$("setLvl").onchange=e=>{SS.lvl=e.target.checked;renderSets();};
  const L=$("setList");
  L.addEventListener("click",e=>{const b=e.target.closest("[data-eqset]");
    if(b){const s=SETS.find(x=>x.n===b.dataset.eqset);let n=0;const usedRing=new Set();
      for(const i of s.ps){if(!canUse(i))continue;let sl=slotsFor(i);if(!sl.length)continue;let slot=sl[0];
        if(i.s==="Finger"||i.s==="Trinket"){const pair=i.s==="Finger"?["finger1","finger2"]:["trinket1","trinket2"];slot=pair.find(x=>!usedRing.has(x))||pair[0];usedRing.add(slot);}
        equip(slot,i.i);n++;}
      b.textContent=`✓ ${n} piezas equipadas`;
      showToast(`✓ ${esc(s.n)} (${n}) <a href="#equipo" style="color:var(--gold2);text-decoration:underline">${EN?"View in My Gear":"Ver en Mi equipo"}</a>`,4500);
      return;}
    const p=e.target.closest(".sp");if(p)detail(BYID.get(+p.dataset.id));});
  L.addEventListener("mouseover",e=>{if(isTouch)return;const p=e.target.closest(".sp");if(p)showTip(itemTip(BYID.get(+p.dataset.id)),e);else hideTip();});
  L.addEventListener("mousemove",e=>{if(!tip.hidden)moveTip(e);});L.addEventListener("mouseleave",hideTip);
}

/* ===================== ASISTENTE CHAT (GPU LOCAL OLLAMA + FALLBACK JS) ===================== */
function parseGearIntent(raw){
  const t=" "+norm(raw).replace(/[,.;:!?()]/g," ")+" ";
  const has=w=>t.includes(" "+norm(w)+" ");
  const prio=[];
  for(const s of ALLST)for(const al of s[2])if(has(al)){if(!prio.includes(s[0]))prio.push(s[0]);break;}
  for(const f of ALLFX)for(const al of f[2])if(has(al)){const k="fx:"+f[0];if(!prio.includes(k))prio.push(k);break;}
  if((has("dano")||has("damage"))&&!prio.includes("sd")&&!prio.includes("sp")&&!prio.includes("ap"))prio.push(["Mage","Warlock","Priest"].includes(CH.cls)?"sp":"ap");
  if(has("tanque")||has("tank"))for(const k of["sta","arm","def"])if(!prio.includes(k))prio.push(k);
  if(has("healer")||has("curar")||has("sanar"))for(const k of["heal","int","mp5"])if(!prio.includes(k))prio.push(k);
  let armor="any";
  for(const[w,a]of Object.entries(ARMOR_AL))if(has(w)&&ARMOR_MAIN.includes(a)){armor=a;break;}
  if(has("mejor armadura")||has("mi armadura"))armor="best";
  const q=has("legendario")||has("legendarios")||has("legendary")?5:has("epico")||has("epicos")||has("morado")||has("epic")?4:has("raro")||has("raros")||has("azul")||has("rare")?3:has("verde")||has("verdes")||has("uncommon")||has("green")?2:0;
  const lv=t.match(/(?:nivel|level|lvl)\s*(\d+)(?:\s*(?:a|-|al|hasta|y|to)\s*(\d+))?/);
  const min=lv?lv[1]:"",max=lv?(lv[2]||lv[1]):"";
  const ah=has("subasta")||has("ah")||has("auction");
  const weap=!(has("sin arma")||has("sin armas")||has("no weapons"));
  const empty=has("vacias")||has("vacios")||has("solo vacias");
  const setMatch=availableSets().find(([n])=>norm(raw).includes(norm(n)));
  return{prio,q,armor,min,max,weap,empty,ah,set:setMatch?setMatch[0]:""};
}

async function askOllama(raw){
  const ctrl=new AbortController();const tm=setTimeout(()=>ctrl.abort(),12000);
  try{
    const stList=ALLST.map(s=>`${s[0]}(${s[1]})`).join(", ");
    const fxList=ALLFX.map(f=>`fx:${f[0]}(${f[1]})`).join(", ");
    const sys=`Eres un asistente de equipo de WoW Forever. Personaje: ${CH.cls} nivel ${CH.lvl}.
Convierte el pedido del usuario en JSON válido con estas claves exactas:
{"prio":["sp"],"q":0,"armor":"any","min":"","max":"","weap":true,"empty":false,"ah":false,"set":"","reply":"frase corta"}
Claves válidas para prio: ${stList}, ${fxList}.
q: 0=cualquiera, 2=verde, 3=azul, 4=épico, 5=legendario.
armor: "any","best","Cloth","Leather","Mail","Plate".
Responde SOLO JSON.`;
    const r=await fetch("http://127.0.0.1:11434/api/chat",{
      method:"POST",signal:ctrl.signal,
      headers:{"Content-Type":"application/json"},
      body:JSON.stringify({model:"llama3.2:latest",stream:false,format:"json",options:{temperature:0.1},
        messages:[{role:"system",content:sys},{role:"user",content:raw}]})
    });
    if(!r.ok)return null;
    const d=await r.json();const txt=d&&d.message&&d.message.content;
    return txt?JSON.parse(txt):null;
  }catch{return null;}
  finally{clearTimeout(tm);}
}

function buildChat(){
  const log=$("chatLog"),inp=$("chatIn"),eng=$("chatEngine"),form=$("chatForm");
  if(!log||!inp||!form)return;
  const addMsg=(who,html)=>{const d=document.createElement("div");d.className="chat-msg "+who;d.innerHTML=html;log.appendChild(d);log.scrollTop=log.scrollHeight;};
  addMsg("bot",EN?"Tell me what gear you want (e.g. <i>\"Equip the highest spell power set\"</i>).":"Dime qué equipo quieres armar (ej. <i>«Ponme el set que me dé la mayor cantidad de poder con hechizo»</i>).");
  const validPrio=new Set([...ALLST.map(s=>s[0]),...ALLFX.map(f=>"fx:"+f[0])]);
  const handle=async raw=>{
    const txt=raw.trim();if(!txt)return;
    log.innerHTML="";
    addMsg("user",esc(txt));inp.value="";$("chatSend").disabled=true;
    const waitEl=document.createElement("div");waitEl.className="chat-msg bot";waitEl.textContent=EN?"Searching our database…":"Buscando en nuestra base de datos…";log.appendChild(waitEl);
    let cfg=await askOllama(txt),usedAI=!!cfg;
    waitEl.remove();
    const fb=parseGearIntent(txt);
    if(!cfg){cfg=fb;}
    else{
      cfg.prio=Array.isArray(cfg.prio)?cfg.prio.filter(k=>validPrio.has(k)):[];
      if(!cfg.prio.length)cfg.prio=fb.prio;
    }
    if(!cfg.prio.length){
      if(cfg.set)cfg.prio=[...(PRIO[CH.cls]||["sta"])];
      else{
        addMsg("bot",EN?"I couldn't detect a stat or effect. Try naming one like <b>spell power</b>, <b>agility</b>, <b>stamina</b> or <b>healing</b>.":"No identifiqué una estadística. Prueba pedir por ejemplo <b>poder con hechizos</b>, <b>agilidad</b>, <b>aguante</b> o <b>sanación</b>.");
        $("chatSend").disabled=false;return;
      }
    }
    eng.textContent=usedAI?"GPU local (Ollama)":"Modo navegador";
    const a=autoCfg();
    a.prio=cfg.prio;
    if(cfg.q!==undefined)a.q=+cfg.q||0;
    if(cfg.armor)a.armor=cfg.armor;
    if(cfg.min!==undefined)a.min=String(cfg.min||"");
    if(cfg.max!==undefined)a.max=String(cfg.max||"");
    if(cfg.weap!==undefined)a.weap=!!cfg.weap;
    if(cfg.empty!==undefined)a.empty=!!cfg.empty;
    if(cfg.ah!==undefined)a.ah=!!cfg.ah;
    if(cfg.set!==undefined)a.set=String(cfg.set||"");
    saveCH();renderAuto();
    const sum=autoEquip();
    addMsg("bot",(cfg.reply?`<div>${esc(cfg.reply)}</div>`:"")+(sum||""));
    $("chatSend").disabled=false;
  };
  form.onsubmit=e=>{e.preventDefault();handle(inp.value);};
}

/* ===================== navegación y modales ===================== */
function setupDialogs(){
  document.querySelectorAll("[data-close-dlg]").forEach(b=>b.onclick=()=>b.closest("dialog").close());
  document.querySelectorAll("dialog").forEach(dlg=>{
    dlg.addEventListener("click",e=>{if(e.target===dlg)dlg.close();});
    dlg.addEventListener("close",hideTip);
  });
  document.addEventListener("keydown",e=>{if(e.key==="Escape")closeFilterDrawer();});
}

function syncChar(){
  $("cClass").innerHTML=Object.keys(CD.classes).map(c=>`<option value="${c}">${CLASS_ES[c]||c}</option>`).join("");$("cClass").value=CH.cls;
  const cid=String(CD.classes[CH.cls].id);const races=Object.entries(CD.combos).filter(([r,cl])=>cl.map(String).includes(cid)).map(([r])=>r);
  if(!races.includes(CH.race))CH.race=races[0];
  $("cRace").innerHTML=races.map(r=>`<option value="${r}">${RACE_ES[CD.races[r].name]||CD.races[r].name}</option>`).join("");$("cRace").value=CH.race;
  $("cLvl").value=CH.lvl;
}

function renderAll(){render();renderGear();renderTalents();if(CH.auto)renderAuto();if(!$("v-sets").hidden)renderSets();}

function defaultView(){return window.innerWidth>=900?"equipo":"inicio";}
function route(){
  const raw=(location.hash||"").slice(1);
  const views=["inicio","equipo","sets","buscar","talentos"];
  const ok=views.includes(raw)?raw:defaultView();
  views.forEach(x=>$("v-"+x).hidden=x!==ok);
  document.querySelectorAll(".main-nav a").forEach(a=>{
    const on=a.dataset.v===ok;
    a.classList.toggle("on",on);
    if(on)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current");
  });
  hideTip();closeFilterDrawer();
  if(ok==="talentos")renderTalents();
  if(ok==="sets")renderSets();
  if(ok==="equipo")renderTotals();
}
window.addEventListener("hashchange",route);

(async()=>{
  try{
    setupDialogs();
    const [it,tl,cd,at]=await Promise.all(["items.json","talents.json","classdata.json","atlas.json"].map(f=>fetch(f).then(r=>{if(!r.ok)throw new Error(f);return r.json();})));
    ITEMS=it;TAL=tl;CD=cd;AT=at;
    if(!EN){try{TES=await fetch("talents_es.json").then(r=>r.json());}catch{}}
    try{SRC_EN=await fetch("src_en.json").then(r=>r.json());if(!EN)SRC_L=await fetch(`src_${LANG}.json`).then(r=>r.json());}catch{}
    let names={};if(!EN){try{names=await fetch(`names_${LANG}.json`).then(r=>r.json());const alt=await fetch(`names_${LANG==="esMX"?"esES":"esMX"}.json`).then(r=>r.json());for(const k in alt)if(!names[k])names[k]=alt[k];}catch{}}
    ITEMS.forEach(i=>{i.src=srcText(i);i._fx=parseFx(i.e);if(i.e)i.e=i.e.split(" | ").map(effText).join(" | ");i.er=i.r>1?i.r:(i.h||Math.max(1,Math.min(60,i.l-5)));i.en=i.n;if(names[i.i])i.n=names[i.i];i._n=norm(i.n+" "+i.en+" "+(i.set||"")+" "+(i.src||"")+" "+(i.e||""));BYID.set(i.i,i);});
    $("cLang").innerHTML=Object.entries(LANGS).map(([k,v])=>`<option value="${k}">${v}</option>`).join("");$("cLang").value=LANG;
    $("cLang").onchange=e=>{const v=e.target.value;try{localStorage.setItem("wowf_lang",v);}catch{}window.name="wowf_lang="+v;location.reload();};
    const saved=store("wowf_char");if(saved&&saved.cls&&CD.classes[saved.cls])Object.assign(CH,saved);
    $("meta").textContent=`${ITEMS.length.toLocaleString(EN?"en":"es")} ítems · 9 clases · WoW Forever 1.60.1`;
    $("hubItemsMeta").textContent=`${ITEMS.length.toLocaleString(EN?"en":"es")} ${EN?"items indexed →":"ítems indexados →"}`;
    syncChar();buildSearch();buildGear();buildAuto();buildTalents();buildSets();buildChat();
    $("cClass").onchange=e=>{CH.cls=e.target.value;syncChar();saveCH();renderAll();};
    $("cRace").onchange=e=>{CH.race=e.target.value;saveCH();renderTotals();};
    $("cLvl").onchange=e=>{CH.lvl=Math.max(1,Math.min(60,+e.target.value||60));e.target.value=CH.lvl;trimTalents();saveCH();renderAll();};
    renderAll();route();
  }catch(e){$("loading").textContent="No se pudo cargar la base de datos: "+e.message;$("meta").textContent="Error al cargar.";}
})();
