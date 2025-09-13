export type Contact = {
  name: string;
  role: string;
  location: string;
};

export type Hunter = Contact;

const INITIAL_CONTACTS: Contact[] = [
  { name: "Giyu Tomioka", role: "Water Pillar", location: "Demon Slayer Corps HQ" },
  { name: "Tanjiro Kamado", role: "Demon Slayer", location: "Butterfly Mansion" },
  { name: "Nezuko Kamado", role: "Demon (Ally)", location: "Butterfly Mansion" },
  { name: "Zenitsu Agatsuma", role: "Demon Slayer", location: "Butterfly Mansion" },
  { name: "Inosuke Hashibira", role: "Demon Slayer", location: "Butterfly Mansion" }
];

const CONTACT_ADDED_PREFIX = "📱 Contacto agregado:";
const SORTED_CONTACTS_PREFIX = "📋 Agenda de contactos (ordenada por nombre):";
const LINEAR_SEARCH_PREFIX = "🔍 Búsqueda lineal:";
const BINARY_SEARCH_PREFIX = "🎯 Búsqueda binaria:";
const SEARCH_COMPARISON_MESSAGE = "💡 La búsqueda binaria es más eficiente para conjuntos grandes y ordenados!";
const CONTACTS_COUNT_PREFIX = "📊 Total de contactos:";
const CONTACT_NOT_FOUND_MESSAGE = "❌ Contacto no encontrado";

let contacts: Contact[] = [...INITIAL_CONTACTS].sort((a, b) => a.name.localeCompare(b.name));

export function addContact(contact: Contact): void {
  contacts.push(contact);
  contacts.sort((a, b) => a.name.localeCompare(b.name));
}

export function addHunter(hunter: Hunter): void {
  addContact(hunter);
}

export function findContactLinear(name: string): Contact | undefined {
  return contacts.find(contact => contact.name.toLowerCase().includes(name.toLowerCase()));
}

export function findContactBinary(name: string): Contact | undefined {
  let left = 0;
  let right = contacts.length - 1;
  
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    const comparison = contacts[mid]!.name.localeCompare(name);
    
    if (comparison === 0) {
      return contacts[mid];
    }
    
    if (comparison < 0) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }
  
  return undefined;
}

export function findHunterLinear(name: string): Hunter | undefined {
  return findContactLinear(name);
}

export function findHunterBinary(name: string): Hunter | undefined {
  return findContactBinary(name);
}

export function getAllContacts(): Contact[] {
  return [...contacts];
}

export function runContactAgendaDemo(): void {
  console.log(CONTACTS_COUNT_PREFIX, `${contacts.length} contactos iniciales`);
  console.log(SORTED_CONTACTS_PREFIX);
  contacts.forEach((contact, index) => {
    console.log(`  ${index + 1}. ${contact.name} - ${contact.role} (${contact.location})`);
  });
  
  const newContact: Contact = { 
    name: "Kyojuro Rengoku", 
    role: "Flame Pillar", 
    location: "Demon Slayer Corps HQ" 
  };
  
  addContact(newContact);
  console.log(`\n${CONTACT_ADDED_PREFIX}`, newContact);
  console.log(CONTACTS_COUNT_PREFIX, `${contacts.length} contactos totales`);
  
  console.log(`\n🔍 Demostrando algoritmos de búsqueda:`);
  const searchTarget = "Tanjiro Kamado";
  console.log(`Buscando: "${searchTarget}"`);
  
  const linearResult = findContactLinear(searchTarget);
  const binaryResult = findContactBinary(searchTarget);
  
  console.log(LINEAR_SEARCH_PREFIX, linearResult || CONTACT_NOT_FOUND_MESSAGE);
  console.log(BINARY_SEARCH_PREFIX, binaryResult || CONTACT_NOT_FOUND_MESSAGE);
  console.log(`\n${SEARCH_COMPARISON_MESSAGE}`);
}

export function runHuntersDemo(): void {
  runContactAgendaDemo();
}

// =======================================
// 🎯 RETOS ADICIONALES M4
// =======================================

export function missionAssignmentChallenge(): void {
  console.log("🎯 Reto Adicional: Sistema de Asignación de Misiones");
  console.log("📝 Objetivo: Asignar misiones basadas en habilidades y experiencia\n");
  
  const missions = [
    { name: "Patrol Village", difficulty: "Easy", requiredRank: "Mizunoto" },
    { name: "Hunt Lower Moon", difficulty: "Hard", requiredRank: "Kinoto" },
    { name: "Rescue Mission", difficulty: "Medium", requiredRank: "Kanoto" },
    { name: "Upper Moon Battle", difficulty: "Extreme", requiredRank: "Pillar" }
  ];
  
  const hunters = getAllContacts();
  
  console.log("📋 Misiones disponibles:");
  missions.forEach((mission, index) => {
    console.log(`  ${index + 1}. ${mission.name} (${mission.difficulty}) - Req: ${mission.requiredRank}`);
  });
  
  console.log("\n🎯 Asignaciones recomendadas:");
  missions.forEach(mission => {
    const suitableHunter = findSuitableHunter(hunters, mission.requiredRank);
    console.log(`  ${mission.name} → ${suitableHunter?.name || "No hunter available"}`);
  });
}

function findSuitableHunter(hunters: Contact[], requiredRank: string): Contact | undefined {
  const rankHierarchy = ["Mizunoto", "Kanoto", "Kinoto", "Pillar"];
  const requiredLevel = rankHierarchy.indexOf(requiredRank);
  
  return hunters.find(hunter => {
    const hunterLevel = rankHierarchy.findIndex(rank => hunter.role.includes(rank) || hunter.role === "Pillar");
    return hunterLevel >= requiredLevel || hunter.role.includes("Pillar");
  });
}

export function hunterStatsChallenge(): void {
  console.log("📊 Reto Adicional: Estadísticas de Demon Slayers");
  console.log("📝 Objetivo: Analizar y mostrar estadísticas del cuerpo de cazadores\n");
  
  const hunters = getAllContacts();
  const stats = analyzeHunterStats(hunters);
  
  console.log("📊 Estadísticas del Cuerpo de Demon Slayers:");
  console.log(`  👥 Total de miembros: ${stats.total}`);
  console.log(`  🏛️ Pilares: ${stats.pillars}`);
  console.log(`  ⚔️ Cazadores regulares: ${stats.regularSlayers}`);
  console.log(`  👹 Demonios aliados: ${stats.demonAllies}`);
  
  console.log("\n📍 Distribución por ubicación:");
  Object.entries(stats.locationDistribution).forEach(([location, count]) => {
    console.log(`  ${location}: ${count} miembros`);
  });
  
  console.log("\n🏆 Cazador más experimentado:", stats.mostExperienced?.name || "N/A");
}

function analyzeHunterStats(hunters: Contact[]) {
  const stats = {
    total: hunters.length,
    pillars: 0,
    regularSlayers: 0,
    demonAllies: 0,
    locationDistribution: {} as Record<string, number>,
    mostExperienced: null as Contact | null
  };
  
  hunters.forEach(hunter => {
    if (hunter.role.includes("Pillar")) {
      stats.pillars++;
    } else if (hunter.role.includes("Demon")) {
      stats.demonAllies++;
    } else {
      stats.regularSlayers++;
    }
    
    stats.locationDistribution[hunter.location] = (stats.locationDistribution[hunter.location] || 0) + 1;
    
    if (hunter.role.includes("Pillar") && !stats.mostExperienced) {
      stats.mostExperienced = hunter;
    }
  });
  
  return stats;
}

export function emergencyResponseChallenge(): void {
  console.log("🚨 Reto Adicional: Sistema de Respuesta a Emergencias");
  console.log("📝 Objetivo: Coordinar respuesta rápida ante amenazas demoníacas\n");
  
  const emergencyContacts = [
    { name: "Kagaya Ubuyashiki", role: "Master", priority: 1, response: "Strategic Command" },
    { name: "Giyu Tomioka", role: "Water Pillar", priority: 2, response: "Combat Response" },
    { name: "Shinobu Kocho", role: "Insect Pillar", priority: 2, response: "Medical Support" },
    { name: "Tanjiro Kamado", role: "Demon Slayer", priority: 3, response: "Field Support" }
  ];
  
  console.log("🚨 Protocolo de Emergencia activado!");
  console.log("📞 Contactos de emergencia por prioridad:");
  
  const sortedContacts = emergencyContacts.sort((a, b) => a.priority - b.priority);
  sortedContacts.forEach(contact => {
    console.log(`  Prioridad ${contact.priority}: ${contact.name} - ${contact.response}`);
  });
  
  console.log("\n⚡ Secuencia de activación:");
  console.log("1. Notificar al Master");
  console.log("2. Desplegar Pilares disponibles");
  console.log("3. Coordinar apoyo de campo");
  console.log("4. Activar protocolo médico");
  console.log("✅ Sistema de emergencia listo");
}