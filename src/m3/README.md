# M3: Funciones y Modularidad - Danza de Combate Demon Slayer

## 📖 Descripción
Este módulo implementa el **Reto Módulo 3** del Propedéutico, enseñando funciones y modularidad a través de una coreografía de danza de combate temática de Demon Slayer. Transforma la secuencia de baile original en una "Danza de Combate Demon Slayer" manteniendo todos los pasos y estructura del reto.

## 🎯 Objetivos de Aprendizaje
- **Declaración y uso de funciones** con sintaxis básica de JavaScript/TypeScript
- **Modularidad** - División del código en partes lógicas
- **Composición y orquestación** de funciones
- **Evitar repetición de código** usando funciones
- **Estructuras de control** para manejar repeticiones

## 📁 Archivos
- `exploration.ts` - Funciones modulares de la coreografía de danza

## 🕺 Funciones de Movimientos Básicos

### `beginDance(): void`
Inicia la danza de combate.
```typescript
beginDance(); // "🕺 Starting the Demon Slayer Combat Dance..."
```

### `stepsRightLeft(): void`
Ejecuta dos pasos a la derecha e izquierda.
```typescript
stepsRightLeft();
// "➡️ Two steps to the right"
// "⬅️ Two steps to the left"
```

### `raiseArms(): void`, `holdPosition(): void`, `lowerArms(): void`
Movimientos individuales de brazos.
```typescript
raiseArms();     // "🙌 Raising arms to 45 degrees (medium speed)"
holdPosition();  // "⏱️ Holding position for 3 seconds"
lowerArms();     // "⬇️ Lowering arms to 0 degrees (medium speed)"
```

### `turnRight(): void`, `turnLeft(): void`
Giros completos hacia derecha e izquierda.
```typescript
turnRight(); // "🔄 Complete turn to the right"
turnLeft();  // "🔃 Complete turn to the left"
```

## 🎼 Funciones de Secuencias Complejas

### `armMovementSequence(): void`
**Modularidad en acción**: Combina múltiples funciones en una secuencia compleja.
```typescript
function armMovementSequence(): void {
  raiseArms();
  holdPosition();
  lowerArms();
  console.log("🔀 Moving right and left while arms move");
  stepsRightLeft();
}
```

### `forwardBackwardSequence(): void`
Secuencia de pasos adelante/atrás con palmadas.
```typescript
function forwardBackwardSequence(): void {
  stepsForward();  // "⬆️ Two steps forward"
  clap();          // "👏 Clap!"
  stepsBackward(); // "⬇️ Two steps backward"
  clap();          // "👏 Clap!"
}
```

## 🎭 Función Principal Orquestadora

### `executeFullDance(): void`
**Gestión secuencial**: Función principal que ejecuta toda la coreografía siguiendo exactamente la secuencia del reto original:

```typescript
function executeFullDance(): void {
  beginDance();
  
  // 1. Repetir 6 veces: pasos derecha-izquierda
  for (let i = 1; i <= REPETITION_COUNT_SIX; i++) {
    stepsRightLeft();
  }
  
  // 2-6. Secuencia de brazos + desplazamiento + giro derecha
  armMovementSequence();
  turnRight();
  
  // 7-12. Repetir 4 veces: adelante-palmada-atrás-palmada
  for (let i = 1; i <= REPETITION_COUNT_FOUR; i++) {
    forwardBackwardSequence();
  }
  
  // Repetir secuencia con giro izquierda
  armMovementSequence();
  turnLeft();
  
  // Repetición final
  for (let i = 1; i <= REPETITION_COUNT_FOUR; i++) {
    forwardBackwardSequence();
  }
  
  // Final: 6 veces pasos derecha-izquierda
  for (let i = 1; i <= REPETITION_COUNT_SIX; i++) {
    stepsRightLeft();
  }
  
  completeDance();
}
```

## 📚 Conceptos del Reto Implementados

### ✅ División Modular
**¿Este código se puede hacer modular?** ¡SÍ!
- **Módulo de movimientos básicos**: `stepsRightLeft()`, `stepsForward()`, `clap()`
- **Módulo de brazos**: `raiseArms()`, `holdPosition()`, `lowerArms()`
- **Módulo de giros**: `turnRight()`, `turnLeft()`
- **Módulo de secuencias**: `armMovementSequence()`, `forwardBackwardSequence()`
- **Módulo principal**: `executeFullDance()`

### ✅ Funciones para Evitar Repetición
En lugar de escribir 6 veces los pasos derecha-izquierda:
```typescript
// ❌ Sin funciones (repetitivo)
console.log("Two steps to the right");
console.log("Two steps to the left");
// ... repetir 5 veces más

// ✅ Con funciones (modular)
for (let i = 1; i <= 6; i++) {
  stepsRightLeft();
}
```

### ✅ Estructuras de Control
- **Bucles `for`** para manejar repeticiones (6 veces, 4 veces)
- **Funciones modulares** que se llaman en orden secuencial
- **Constantes** para números de repetición (`REPETITION_COUNT_SIX`, `REPETITION_COUNT_FOUR`)

### ✅ Nombres Descriptivos
Todas las funciones tienen nombres que describen claramente qué hacen:
- `stepsRightLeft()` - pasos derecha e izquierda
- `armMovementSequence()` - secuencia completa de brazos
- `forwardBackwardSequence()` - secuencia adelante-atrás con palmadas

## 🚀 Uso del Módulo
```typescript
import { executeFullDance, stepsRightLeft, armMovementSequence } from './exploration';

// Ejecutar coreografía completa
executeFullDance();

// O usar funciones individuales
stepsRightLeft();
armMovementSequence();
```

## ✅ TODO para Estudiantes (Nivel Complementario)
El archivo incluye TODOs para el **reto complementario** de "Coreografía de luces":
1. `lightChoreography()` - Función principal de luces
2. `lightSequenceRightLeft()` - Patrones de luces derecha-izquierda

## 🧪 Testing Completo
Tests exhaustivos en `tests/m3.test.ts`:
- **Tests unitarios** para cada función individual
- **Tests de integración** para secuencias complejas
- **Verificación completa** de la coreografía total
- **Cobertura 100%** de todas las funciones

## 💡 Beneficios Demostrados del Reto

### 1. **Modularidad**
- Cada movimiento es una función independiente
- Fácil modificar un movimiento sin afectar otros
- Funciones reutilizables en diferentes contextos

### 2. **Evitar Repetición**
- Un solo `stepsRightLeft()` se usa múltiples veces
- Bucles `for` reemplazan código repetitivo
- Mantenimiento simplificado

### 3. **Estructura Clara**
- `executeFullDance()` lee como la descripción original del baile
- Flujo lógico fácil de seguir
- Comentarios que mapean a los pasos originales

### 4. **Mantenibilidad**
- Cambiar un paso requiere editar solo una función
- Añadir nuevos movimientos es trivial
- Testing individual de cada componente

Este módulo responde completamente al **Reto Módulo 3** mostrando cómo transformar una secuencia repetitiva en código modular, mantenible y eficiente usando funciones y estructuras de control.