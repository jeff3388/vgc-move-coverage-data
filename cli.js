#!/usr/bin/env node
// VGC Move Coverage Data CLI
// Usage: node cli.js [--spread | --priority | --coverage <type> | --hits-super <type> | --all]

const spreadMoves = [
  { name: "Earthquake",       type: "Ground",   bp: 100, effectiveBP: 75,   accuracy: 100, users: ["Koraidon", "Groudon", "Garchomp"] },
  { name: "Rock Slide",       type: "Rock",     bp: 75,  effectiveBP: 56.25,accuracy: 90,  users: ["Groudon", "Koraidon", "Landorus-T"] },
  { name: "Blizzard",         type: "Ice",      bp: 110, effectiveBP: 82.5, accuracy: 70,  users: ["Kyogre", "Calyrex-Ice"] },
  { name: "Heat Wave",        type: "Fire",     bp: 95,  effectiveBP: 71.25,accuracy: 90,  users: ["Torkoal", "Gouging Fire", "Ninetales"] },
  { name: "Bleakwind Storm",  type: "Flying",   bp: 100, effectiveBP: 75,   accuracy: 80,  users: ["Tornadus"] },
  { name: "Discharge",        type: "Electric", bp: 80,  effectiveBP: 60,   accuracy: 100, users: ["Miraidon", "Iron Hands"] },
  { name: "Hyper Voice",      type: "Normal",   bp: 90,  effectiveBP: 67.5, accuracy: 100, users: ["Farigiraf", "Sylveon"] },
  { name: "Dazzling Gleam",   type: "Fairy",    bp: 80,  effectiveBP: 60,   accuracy: 100, users: ["Flutter Mane", "Zacian"] },
  { name: "Astral Barrage",   type: "Ghost",    bp: 120, effectiveBP: 90,   accuracy: 100, users: ["Calyrex-Shadow"] },
  { name: "Origin Pulse",     type: "Water",    bp: 110, effectiveBP: 82.5, accuracy: 85,  users: ["Kyogre"] },
  { name: "Precipice Blades", type: "Ground",   bp: 120, effectiveBP: 90,   accuracy: 85,  users: ["Groudon"] },
];

const priorityMoves = [
  { name: "Fake Out",      type: "Normal", priority: 3, bp: 40, users: ["Incineroar", "Rillaboom", "Weavile"] },
  { name: "Extreme Speed", type: "Normal", priority: 2, bp: 80, users: ["Dragonite", "Arcanine"] },
  { name: "Aqua Jet",      type: "Water",  priority: 1, bp: 40, users: ["Palafin", "Azumarill"] },
  { name: "Bullet Punch",  type: "Steel",  priority: 1, bp: 40, users: ["Scizor", "Metagross"] },
  { name: "Grassy Glide",  type: "Grass",  priority: 1, bp: 70, users: ["Rillaboom"], note: "Priority only on Grassy Terrain" },
  { name: "Sucker Punch",  type: "Dark",   priority: 1, bp: 70, users: ["Kingambit", "Incineroar"], note: "Fails if target doesn't attack" },
  { name: "Rage Powder",   type: "Bug",    priority: 2, bp: 0,  users: ["Amoonguss"], note: "Redirect to self" },
  { name: "Follow Me",     type: "Normal", priority: 3, bp: 0,  users: ["Indeedee-F"], note: "Redirect to self" },
];

const typeChart = {
  Fire:     ["Grass", "Ice", "Bug", "Steel"],
  Water:    ["Fire", "Ground", "Rock"],
  Electric: ["Water", "Flying"],
  Grass:    ["Water", "Ground", "Rock"],
  Ice:      ["Grass", "Ground", "Flying", "Dragon"],
  Fighting: ["Normal", "Ice", "Rock", "Dark", "Steel"],
  Poison:   ["Grass", "Fairy"],
  Ground:   ["Fire", "Electric", "Poison", "Rock", "Steel"],
  Flying:   ["Grass", "Fighting", "Bug"],
  Psychic:  ["Fighting", "Poison"],
  Bug:      ["Grass", "Psychic", "Dark"],
  Rock:     ["Fire", "Ice", "Flying", "Bug"],
  Ghost:    ["Psychic", "Ghost"],
  Dragon:   ["Dragon"],
  Dark:     ["Psychic", "Ghost"],
  Steel:    ["Ice", "Rock", "Fairy"],
  Fairy:    ["Fighting", "Dragon", "Dark"],
};

const args = process.argv.slice(2);

if (args.includes("--spread")) {
  console.log("\n=== Spread Moves (VGC Doubles ×0.75) ===\n");
  console.log("Move               | Type     | Raw BP | Eff BP | Acc  | Notable Users");
  console.log("-------------------|----------|--------|--------|------|-------------------");
  spreadMoves.forEach(m => {
    const name = m.name.padEnd(18);
    const type = m.type.padEnd(8);
    const bp = String(m.bp).padEnd(6);
    const eff = String(m.effectiveBP).padEnd(6);
    const acc = String(m.accuracy + "%").padEnd(4);
    console.log(`${name} | ${type} | ${bp} | ${eff} | ${acc} | ${m.users.join(", ")}`);
  });

} else if (args.includes("--priority")) {
  console.log("\n=== Priority Moves ===\n");
  priorityMoves.sort((a, b) => b.priority - a.priority).forEach(m => {
    console.log(`[+${m.priority}] ${m.name} (${m.type}) — BP: ${m.bp || "—"}`);
    console.log(`     Users: ${m.users.join(", ")}`);
    if (m.note) console.log(`     Note: ${m.note}`);
    console.log();
  });

} else if (args.includes("--coverage")) {
  const typeArg = args[args.indexOf("--coverage") + 1];
  if (!typeArg) { console.log("Usage: node cli.js --coverage <type>"); process.exit(1); }
  const type = Object.keys(typeChart).find(t => t.toLowerCase() === typeArg.toLowerCase());
  if (!type) { console.log(`Unknown type: ${typeArg}`); process.exit(1); }
  console.log(`\n${type} hits super-effectively against: ${typeChart[type].join(", ")}`);

} else if (args.includes("--hits-super")) {
  const typeArg = args[args.indexOf("--hits-super") + 1];
  if (!typeArg) { console.log("Usage: node cli.js --hits-super <type>"); process.exit(1); }
  const target = typeArg.charAt(0).toUpperCase() + typeArg.slice(1).toLowerCase();
  const hitters = Object.entries(typeChart)
    .filter(([, targets]) => targets.includes(target))
    .map(([type]) => type);
  if (hitters.length === 0) { console.log(`No types hit ${target} super-effectively.`); }
  else { console.log(`\nTypes that hit ${target} super-effectively: ${hitters.join(", ")}`); }

} else {
  console.log(`
VGC Move Coverage Data CLI

Usage:
  node cli.js --spread              List all spread moves with doubles BP
  node cli.js --priority            List all priority moves by priority tier
  node cli.js --coverage <type>     Show what <type> hits super-effectively
  node cli.js --hits-super <type>   Show what hits <type> super-effectively

Examples:
  node cli.js --spread
  node cli.js --coverage fire
  node cli.js --hits-super dragon
`);
}
