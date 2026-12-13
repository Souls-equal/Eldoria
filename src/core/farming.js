/*
 * Durées de pousse et récolte passives - module pur (roadmap 9.7).
 *
 * Chaque joueur peut entretenir le même carré de plantes. La parcelle est
 * déterministe : c'est l'index de la plante qui décide de son type et de sa
 * durée, pas un tirage. Deux joueurs qui regardent la même parcelle voient donc
 * la même chose, et `sidebar` peut afficher un compte à rebours exact.
 */

export const FARM_PLOTS = 5;

export const CROP_TYPES = [
  { id: "cranberry", label: "Cranberry", block: "Beetroots", seconds: 45, money: 12, xp: 6, food: 0 },
  { id: "wheat", label: "Wheat", block: "Wheat", seconds: 70, money: 20, xp: 10, food: 0 },
  { id: "corn", label: "Corn", block: "Corn", seconds: 100, money: 32, xp: 16, food: 0 },
  { id: "pumpkin", label: "Pumpkin", block: "Pumpkin", seconds: 140, money: 50, xp: 24, food: 0 },
];

/** Type de plante d'une parcelle (déterministe). */
export function cropForPlot(indexInFarm) {
  return CROP_TYPES[((Number(indexInFarm) || 0) % CROP_TYPES.length) + 0];
}

export function growDurationMs(crop) {
  return Math.max(1, Number(crop && crop.seconds) || 45) * 1000;
}

/** État d'une parcelle : `empty`, `growing`, `ready`. */
export function plotState(plantedAtMs, crop, nowMs) {
  if (!plantedAtMs) return "empty";
  const elapsed = Math.max(0, (Number(nowMs) || 0) - Number(plantedAtMs));
  return elapsed >= growDurationMs(crop) ? "ready" : "growing";
}

export function plotRemainingMs(plantedAtMs, crop, nowMs) {
  if (!plantedAtMs) return 0;
  return Math.max(0, growDurationMs(crop) - ((Number(nowMs) || 0) - Number(plantedAtMs)));
}
