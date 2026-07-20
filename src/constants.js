export const CREW_ROLES = [
  'Captain',
  'First Mate',
  'Navigator',
  'Swordsman',
  'Sniper',
  'Cook',
  'Doctor',
  'Musician',
  'Shipwright',
  'Archaeologist',
  'Helmsman',
]

export const WEAPONS_BY_ROLE = {
  Captain: ['Bare Fists', 'Gum-Gum Powers', 'Straw Hat'],
  'First Mate': ['Katana Trio', 'Cutlass', 'Twin Swords'],
  Navigator: ['Clima-Tact', 'Compass', 'Log Pose'],
  Swordsman: ['Katana', 'Cutlass', 'Rapier'],
  Sniper: ['Slingshot', 'Rifle', 'Cannon'],
  Cook: ['Black Leg Style', 'Cleaver', 'Fire Fists'],
  Doctor: ['Rumble Ball', 'Medical Kit', 'Scalpel'],
  Musician: ['Guitar', 'Soul Solid', 'Sound Waves'],
  Shipwright: ['Hammer', 'Saw', 'Wrench'],
  Archaeologist: ['Clima-Tact', 'History Book', 'Dagger'],
  Helmsman: ['Steering Wheel', 'Anchor', 'Grappling Hook'],
}

export const DEVIL_FRUIT_TYPES = ['None', 'Paramecia', 'Zoan', 'Logia']

export const HAKI_TYPES = ['None', 'Armament', 'Observation', "Conqueror's"]

export function computePowerTier(crewmate) {
  let score = 0

  const bounty = Number(crewmate.bounty) || 0
  if (bounty >= 500_000_000) score += 3
  else if (bounty >= 100_000_000) score += 2
  else if (bounty > 0) score += 1

  if (crewmate.devil_fruit_type && crewmate.devil_fruit_type !== 'None') score += 1
  if (crewmate.haki_type === "Conqueror's") score += 2
  else if (crewmate.haki_type && crewmate.haki_type !== 'None') score += 1

  if (score >= 5) return 'Yonko-Tier'
  if (score >= 2) return 'Supernova'
  return 'Rookie'
}

export const POWER_TIER_COLORS = {
  Rookie: '#8d6e4a',
  Supernova: '#c0c0c0',
  'Yonko-Tier': '#f5c518',
}
