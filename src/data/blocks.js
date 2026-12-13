/*
 * Blocs du monde utilisés par Eldoria - une seule liste, une seule raison.
 *
 * Ces noms sont des **blocs de monde** (ce que `api.setBlock` écrit), pas des
 * objets d'inventaire : la liste du jeu pour les objets ne les contient pas, et le
 * build ne prétend donc pas les vérifier. Chacun est utilisé par les projets
 * Bloxd précédents du propriétaire (Dungeon-Break, Golf-Rush, christmas-party) ou
 * est un bloc de base de Bloxd, et se vérifie en jeu en une seconde avec
 * `/eld debug` si un doute subsiste.
 *
 * Règle : le code n'écrit que ces blocs-là. Ajouter un bloc inconnu à cette liste
 * est un choix explicite, jamais un effet de bord.
 */

export const BLOCKS = {
  air: "Air",
  bedrock: "Bedrock",
  stone: "Stone",
  stoneBricks: "Stone Bricks",
  cobblestone: "Cobblestone",
  grass: "Grass Block",
  dirt: "Dirt",
  dirtPath: "Dirt Path",
  gravel: "Gravel",
  sand: "Sand",
  snow: "Snow",
  snowBlock: "Snow Block",
  ice: "Ice",
  clay: "Clay",
  glass: "Glass",
  water: "Water",
  lava: "Lava",
  obsidian: "Obsidian",
  gravelPath: "Gravel",
  mapleLog: "Maple Log",
  mapleLeaves: "Maple Leaves",
  maplePlanks: "Maple Wood Planks",
  coalOre: "Coal Ore",
  ironOre: "Iron Ore",
  goldOre: "Gold Ore",
  diamondOre: "Diamond Ore",
  moonstoneOre: "Moonstone Ore",
  chest: "Chest",
  lantern: "Lantern",
};

/** Un nom de bloc connu du jeu ? Utilisé par les diagnostics, jamais par le rendu. */
export function isKnownBlock(name) {
  return Object.values(BLOCKS).includes(name);
}

/** Bloc de récolte épuisé : minéral, remis en place après un délai. */
export const DEPLETED = BLOCKS.bedrock;
