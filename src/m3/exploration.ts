const DANCE_START_MESSAGE = "🕺 Starting the Demon Slayer Combat Dance...";
const DANCE_END_MESSAGE = "✨ Demon Slayer Combat Dance completed!";
const RIGHT_STEP_MESSAGE = "➡️ Two steps to the right";
const LEFT_STEP_MESSAGE = "⬅️ Two steps to the left";
const ARMS_UP_MESSAGE = "🙌 Raising arms to 45 degrees (medium speed)";
const ARMS_HOLD_MESSAGE = "⏱️ Holding position for 3 seconds";
const ARMS_DOWN_MESSAGE = "⬇️ Lowering arms to 0 degrees (medium speed)";
const TURN_RIGHT_MESSAGE = "🔄 Complete turn to the right";
const TURN_LEFT_MESSAGE = "🔃 Complete turn to the left";
const FORWARD_STEP_MESSAGE = "⬆️ Two steps forward";
const BACKWARD_STEP_MESSAGE = "⬇️ Two steps backward";
const CLAP_MESSAGE = "👏 Clap!";
const REPETITION_COUNT_SIX = 6;
const REPETITION_COUNT_FOUR = 4;
const LIGHT_CHOREOGRAPHY_MESSAGE = "💡 Light choreography";
const LIGHT_SEQUENCE_RIGHT_LEFT_MESSAGE = "💡 Light sequence right left";
const COLORS = ["red", "green", "blue", "yellow", "purple", "orange", "pink", "brown", "gray", "black", "white"];
  
export function beginDance(): void {
  console.log(DANCE_START_MESSAGE);
}

export function stepsRightLeft(): void {
  console.log(RIGHT_STEP_MESSAGE);
  console.log(LEFT_STEP_MESSAGE);
}

export function raiseArms(): void {
  console.log(ARMS_UP_MESSAGE);
}

export function holdPosition(): void {
  console.log(ARMS_HOLD_MESSAGE);
}

export function lowerArms(): void {
  console.log(ARMS_DOWN_MESSAGE);
}

export function armMovementSequence(): void {
  raiseArms();
  holdPosition();
  lowerArms();
  console.log("🔀 Moving right and left while arms move");
  stepsRightLeft();
}

export function turnRight(): void {
  console.log(TURN_RIGHT_MESSAGE);
}

export function turnLeft(): void {
  console.log(TURN_LEFT_MESSAGE);
}

export function stepsForward(): void {
  console.log(FORWARD_STEP_MESSAGE);
}

export function stepsBackward(): void {
  console.log(BACKWARD_STEP_MESSAGE);
}

export function clap(): void {
  console.log(CLAP_MESSAGE);
}

export function forwardBackwardSequence(): void {
  stepsForward(); 
  clap();
  stepsBackward();
  clap();
}

export function completeDance(): void {
  console.log(DANCE_END_MESSAGE);
}

export function executeFullDance(): void {
  beginDance();
  
  console.log("🔢 Repeating side steps 6 times:");
  for (let i = 1; i <= REPETITION_COUNT_SIX; i++) {
    console.log(`  Repetition ${i}:`);
    stepsRightLeft();
  }
  
  console.log("\n🎯 First arm movement sequence:");
  armMovementSequence();
  turnRight();
  
  console.log("\n🔢 Repeating forward-backward sequence 4 times:");
  for (let i = 1; i <= REPETITION_COUNT_FOUR; i++) {
    console.log(`  Repetition ${i}:`);
    forwardBackwardSequence();
  }
  
  console.log("\n🎯 Second arm movement sequence:");
  armMovementSequence();
  turnLeft();
  
  console.log("\n🔢 Repeating forward-backward sequence 4 times:");
  for (let i = 1; i <= REPETITION_COUNT_FOUR; i++) {
    console.log(`  Repetition ${i}:`);
    forwardBackwardSequence();
  }
  
  console.log("\n🔢 Final side steps 6 times:");
  for (let i = 1; i <= REPETITION_COUNT_SIX; i++) {
    console.log(`  Repetition ${i}:`);
    stepsRightLeft();
  }
  
  completeDance();
}

// TODO: Create lightChoreography() function for the complementary level
export function lightChoreography(): void {
  console.log(LIGHT_CHOREOGRAPHY_MESSAGE);
  console.log("💡 Activating light patterns synchronized with movement");
  
  for (let i = 0; i < COLORS.length; i++) {
    console.log(`🌈 Light color: ${COLORS[i]}`);
  }
  
  console.log("✨ Light choreography sequence completed");
}

export function lightSequenceRightLeft(): void {
  console.log(LIGHT_SEQUENCE_RIGHT_LEFT_MESSAGE);
  console.log("💡 Right step - Blue light activated");
  console.log("💡 Left step - Red light activated");
  console.log("💡 Right step - Green light activated");
  console.log("💡 Left step - Yellow light activated");
  console.log("🔄 Light sequence pattern completed");
}

export function executeFullLightChoreography(): void {
  console.log("✨ Starting the Complementary Light Choreography Challenge!");
  console.log("🎭 Simulating dance movements with light patterns\n");
  
  console.log("🎯 Phase 1: Basic Light Choreography");
  lightChoreography();
  
  console.log("\n🎯 Phase 2: Movement-Synchronized Light Sequence");
  lightSequenceRightLeft();
  
  console.log("\n✅ Complementary Light Challenge completed!");
}

// =======================================
// 🎯 ADDITIONAL CHALLENGES M3
// =======================================

export function breathingTechniqueChallenge(): void {
  console.log("🌬️ Reto Adicional: Técnicas de Respiración");
  console.log("📝 Objetivo: Simular diferentes técnicas de respiración de los Demon Slayers\n");
  
  executeWaterBreathing();
  console.log("");
  executeFlameBreathing();
  console.log("");
  executeThunderBreathing();
  console.log("");
  executeBeastBreathing();
}

export function executeWaterBreathing(): void {
  console.log("💧 Técnica de Respiración del Agua - Giyu Tomioka");
  console.log("🌊 Primera Forma: Corte de Superficie del Agua");
  console.log("🌊 Segunda Forma: Rueda de Agua");
  console.log("🌊 Décima Forma: Dragón de Cambio Constante");
  console.log("✨ Técnica de Agua completada");
}

export function executeFlameBreathing(): void {
  console.log("🔥 Técnica de Respiración de las Llamas - Kyojuro Rengoku");
  console.log("🔥 Primera Forma: Forma Desconocida");
  console.log("🔥 Segunda Forma: Bola de Fuego Ascendente");
  console.log("🔥 Novena Forma: Rengoku");
  console.log("✨ Técnica de Llamas completada");
}

export function executeThunderBreathing(): void {
  console.log("⚡ Técnica de Respiración del Trueno - Zenitsu Agatsuma");
  console.log("⚡ Primera Forma: Destello del Rayo");
  console.log("⚡ Primera Forma - Sixfold: Destello del Rayo - Seis veces");
  console.log("⚡ Primera Forma - Eightfold: Destello del Rayo - Ocho veces");
  console.log("✨ Técnica del Trueno completada");
}

export function executeBeastBreathing(): void {
  console.log("🐗 Técnica de Respiración de la Bestia - Inosuke Hashibira");
  console.log("🐗 Primera Forma: Corte Penetrante");
  console.log("🐗 Segunda Forma: Corte Desgarrante");
  console.log("🐗 Séptima Forma: Lanceo Espacial");
  console.log("✨ Técnica de la Bestia completada");
}

export function demonEncounterChallenge(): void {
  console.log("👹 Reto Adicional: Encuentros con Demonios");
  console.log("📝 Objetivo: Simular encuentros y estrategias contra diferentes tipos de demonios\n");
  
  encounterLowerMoon();
  console.log("");
  encounterUpperMoon();
  console.log("");
  encounterMuzan();
}

function encounterLowerMoon(): void {
  console.log("🌙 Encuentro con Luna Inferior");
  console.log("👹 Aparece un demonio de Luna Inferior");
  console.log("⚔️ Preparando estrategia de combate");
  console.log("🤝 Coordinación en equipo");
  console.log("✅ Luna Inferior derrotada");
}

function encounterUpperMoon(): void {
  console.log("🌕 Encuentro con Luna Superior");
  console.log("👹 ¡Un demonio de Luna Superior aparece!");
  console.log("⚠️ ¡Máximo peligro detectado!");
  console.log("🔥 Activando técnicas especiales");
  console.log("💪 Resistencia y determinación");
  console.log("✅ Luna Superior derrotada tras intensa batalla");
}

function encounterMuzan(): void {
  console.log("👹 Encuentro Final: Muzan Kibutsuji");
  console.log("😰 ¡El Rey de los Demonios ha aparecido!");
  console.log("🌅 La batalla final comenzará al amanecer");
  console.log("🤝 Todos los Demon Slayers se unen");
  console.log("🌟 ¡La humanidad prevalece!");
  console.log("🎉 ¡Muzan ha sido derrotado!");
}

export function pillarAssemblyChallenge(): void {
  console.log("🏛️ Reto Adicional: Asamblea de los Pilares");
  console.log("📝 Objetivo: Simular una reunión de los Hashira y sus decisiones\n");
  
  callPillarMeeting();
  console.log("");
  discussMission();
  console.log("");
  assignRoles();
  console.log("");
  concludeMeeting();
}

function callPillarMeeting(): void {
  console.log("🔔 Convocando Asamblea de Pilares");
  console.log("🏛️ Todos los Hashira se reúnen");
  console.log("👥 Pilares presentes:");
  console.log("  💧 Giyu Tomioka - Pilar del Agua");
  console.log("  🔥 Kyojuro Rengoku - Pilar de las Llamas");
  console.log("  💨 Sanemi Shinazugawa - Pilar del Viento");
  console.log("  🪨 Gyomei Himejima - Pilar de la Roca");
}

function discussMission(): void {
  console.log("💬 Discutiendo la próxima misión");
  console.log("🗺️ Analizando reportes de demonios");
  console.log("⚖️ Evaluando riesgos y estrategias");
  console.log("🎯 Definiendo objetivos principales");
}

function assignRoles(): void {
  console.log("📋 Asignando roles y responsabilidades");
  console.log("⚔️ Líder de misión: Pilar más experimentado");
  console.log("🛡️ Apoyo: Demon Slayers de rango inferior");
  console.log("🏥 Rescate: Equipo médico en standby");
}

function concludeMeeting(): void {
  console.log("✅ Asamblea concluida");
  console.log("🤝 Todos los Pilares en acuerdo");
  console.log("🌅 La misión comenzará al amanecer");
  console.log("💪 ¡Por la humanidad!");
}