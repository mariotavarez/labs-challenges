const INITIAL_SHOPPING_LIST = ["Nichirin Blade", "Healing Herbs", "Nichirin Blade", "Wisteria Oil", "Paper Charms", "Healing Herbs", "First Aid Kit", "Paper Charms"];
const SHOPPING_LIST_BEFORE_PREFIX = "🛒 Lista de compras original:";
const SHOPPING_LIST_AFTER_PREFIX = "✨ Lista de compras optimizada:";
const OPTIMIZATION_EXPLANATION = "🔧 Proceso: Eliminación de duplicados y ordenamiento alfabético";
const ITEMS_REMOVED_PREFIX = "❌ Elementos duplicados eliminados:";
const ITEMS_COUNT_PREFIX = "📊 Total de elementos:";

export function optimizeShoppingList(items: string[]): string[] {
  const uniqueItems = [...new Set(items)];
  return uniqueItems.sort((a, b) => a.localeCompare(b));
}

export function optimizeInventory(items: string[]): string[] {
  return optimizeShoppingList(items);
}

function calculateRemovedDuplicates(originalItems: string[], optimizedItems: string[]): number {
  return originalItems.length - optimizedItems.length;
}

export function runShoppingListDemo(): void {
  console.log(SHOPPING_LIST_BEFORE_PREFIX, INITIAL_SHOPPING_LIST);
  console.log(ITEMS_COUNT_PREFIX, `${INITIAL_SHOPPING_LIST.length} elementos`);
  
  console.log(`\n${OPTIMIZATION_EXPLANATION}`);
  const optimized = optimizeShoppingList(INITIAL_SHOPPING_LIST);
  const duplicatesRemoved = calculateRemovedDuplicates(INITIAL_SHOPPING_LIST, optimized);
  
  console.log(SHOPPING_LIST_AFTER_PREFIX, optimized);
  console.log(ITEMS_COUNT_PREFIX, `${optimized.length} elementos únicos`);
  console.log(ITEMS_REMOVED_PREFIX, `${duplicatesRemoved} duplicados eliminados`);
}

export function runInventoryDemo(): void {
  runShoppingListDemo();
}

// =======================================
// 🎯 RETOS ADICIONALES M4
// =======================================

export function weaponInventoryChallenge(): void {
  console.log("⚔️ Reto Adicional: Inventario de Armas Nichirin");
  console.log("📝 Objetivo: Gestionar el inventario de armas especiales\n");
  
  const weaponInventory = [
    "Nichirin Blade - Tanjiro",
    "Nichirin Blade - Giyu", 
    "Dual Nichirin Blades - Inosuke",
    "Nichirin Blade - Zenitsu",
    "Nichirin Blade - Tanjiro",
    "Chain Nichirin Blade - Tengen",
    "Flexible Nichirin Blade - Mitsuri"
  ];
  
  console.log("⚔️ Inventario original de armas:", weaponInventory);
  console.log("📊 Total de armas:", weaponInventory.length);
  
  const optimizedWeapons = optimizeShoppingList(weaponInventory);
  console.log("\n✨ Inventario de armas optimizado:", optimizedWeapons);
  console.log("📊 Armas únicas:", optimizedWeapons.length);
  console.log("❌ Armas duplicadas removidas:", weaponInventory.length - optimizedWeapons.length);
}

export function medicineInventoryChallenge(): void {
  console.log("💊 Reto Adicional: Inventario de Medicinas");
  console.log("📝 Objetivo: Organizar medicinas y pociones curativas\n");
  
  const medicines = [
    "Potion of Healing",
    "Wisteria Extract",
    "Pain Relief Herb",
    "Potion of Healing",
    "Antidote",
    "Recovery Elixir", 
    "Wisteria Extract",
    "Stamina Booster",
    "Pain Relief Herb"
  ];
  
  console.log("💊 Medicinas disponibles:", medicines);
  
  const groupedMedicines = groupMedicinesByType(medicines);
  console.log("\n📋 Medicinas agrupadas por tipo:");
  Object.entries(groupedMedicines).forEach(([type, count]) => {
    console.log(`  ${type}: ${count} unidades`);
  });
  
  const sortedMedicines = optimizeShoppingList(medicines);
  console.log("\n✨ Inventario de medicinas ordenado:", sortedMedicines);
}

function groupMedicinesByType(medicines: string[]): Record<string, number> {
  const grouped: Record<string, number> = {};
  medicines.forEach(medicine => {
    grouped[medicine] = (grouped[medicine] || 0) + 1;
  });
  return grouped;
}

export function supplyChainChallenge(): void {
  console.log("📦 Reto Adicional: Cadena de Suministros");
  console.log("📝 Objetivo: Optimizar la distribución de suministros entre bases\n");
  
  const bases = ["HQ Central", "Base Norte", "Base Sur", "Base Este", "Base Oeste"];
  const supplies = ["Food", "Weapons", "Medicine", "Uniforms", "Equipment"];
  
  console.log("🏢 Bases activas:", bases);
  console.log("📦 Tipos de suministros:", supplies);
  
  console.log("\n🚚 Distribución de suministros:");
  bases.forEach((base, index) => {
    const assignedSupplies = supplies.slice(0, (index % supplies.length) + 1);
    console.log(`  ${base}: ${assignedSupplies.join(", ")}`);
  });
  
  const totalDistributions = bases.length;
  const averageSuppliesPerBase = supplies.length / bases.length;
  
  console.log(`\n📊 Estadísticas:`);
  console.log(`  Total de bases: ${totalDistributions}`);
  console.log(`  Promedio de suministros por base: ${averageSuppliesPerBase.toFixed(1)}`);
  console.log("✅ Cadena de suministros optimizada");
}