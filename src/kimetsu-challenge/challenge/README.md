# ⚔️ Kimetsu Challenge - Sistema de Cazadores de Demonios

<div align="center">

![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![OOP](https://img.shields.io/badge/OOP-FF6B6B?style=for-the-badge&logo=code&logoColor=white)
![Kimetsu](https://img.shields.io/badge/Kimetsu_no_Yaiba-4ECDC4?style=for-the-badge&logo=anime&logoColor=white)

*Un desafío de programación orientada a objetos inspirado en el universo de Demon Slayer*

</div>

---

## 📖 Descripción

Bienvenido al **Kimetsu Challenge**, donde pondrás a prueba tus habilidades de **Programación Orientada a Objetos** creando un sistema de combate inspirado en el anime **Kimetsu no Yaiba**.

Tu misión es desarrollar un sistema que simule batallas épicas entre cazadores de demonios y las criaturas de la oscuridad, utilizando los fundamentos de POO en TypeScript.

## 🎯 Objetivos de Aprendizaje

- ✅ **Encapsulación** - Agrupar datos y métodos en clases cohesivas
- ✅ **Abstracción** - Modelar entidades del mundo real 
- ✅ **Composición** - Combinar objetos para crear funcionalidades complejas
- ✅ **Modularidad** - Organizar código en archivos separados

## 🏗️ Arquitectura del Sistema

```mermaid
classDiagram
    class Hunter {
        +string name
        +string breathing
        +number level
        +number health
        +number strength
        +attack() number
        +receiveDamage(number) void
        +isAlive() boolean
    }
    
    class Demon {
        +string name
        +string type
        +number level
        +number health
        +number power
        +attack() number
        +receiveDamage(number) void
        +isAlive() boolean
    }
    
    class Battle {
        -Hunter hunter
        -Demon demon
        +startCombat() void
    }
    
    Battle --> Hunter
    Battle --> Demon
```

## 📋 Especificaciones Técnicas

### 🛡️ Clase Hunter

Representa a un valiente cazador de demonios del Cuerpo de Cazadores de Demonios.

**Propiedades:**
- `name: string` - Nombre del cazador
- `breathing: string` - Estilo de respiración (ej: "Water", "Fire")
- `level: number` - Nivel de experiencia
- `health: number` - Puntos de vida actuales
- `strength: number` - Poder de ataque base

**Métodos:**
- `attack(): number` - Calcula daño: `strength × level`
- `receiveDamage(damage: number): void` - Reduce vida (sin valores negativos)
- `isAlive(): boolean` - Verifica si `health > 0`

### 👹 Clase Demon

Representa a una criatura demoníaca con poderes sobrenaturales.

**Propiedades:**
- `name: string` - Nombre del demonio
- `type: string` - Clasificación del demonio
- `level: number` - Nivel de peligrosidad
- `health: number` - Puntos de vida actuales
- `power: number` - Poder demoníaco base

**Métodos:**
- `attack(): number` - Calcula daño: `power × 1.5` (ventaja demoníaca)
- `receiveDamage(damage: number): void` - Reduce vida (sin valores negativos)
- `isAlive(): boolean` - Verifica si `health > 0`

### ⚔️ Clase Battle

Orquesta el combate entre un cazador y un demonio.

**Constructor:**
- Recibe instancias de `Hunter` y `Demon`

**Métodos:**
- `startCombat(): void` - Inicia simulación de batalla por turnos:
  - Alterna ataques entre cazador y demonio
  - Muestra el progreso del combate
  - Continúa hasta que uno muera
  - Declara al ganador

## 💡 Ejemplo de Implementación

```typescript
// Crear cazador
const tanjiro = new Hunter("Tanjiro Kamado", "Water Breathing", 3, 100, 25);

// Crear demonio
const mountainDemon = new Demon("Mountain Demon", "Common", 2, 80, 20);

// Iniciar batalla
const battle = new Battle(tanjiro, mountainDemon);
battle.startCombat();
```

## ⏱️ Información del Challenge

| Concepto | Detalle |
|----------|---------|
| **⏰ Tiempo Estimado** | 30 minutos |
| **🎯 Dificultad** | Principiante - Intermedio |
| **📚 Conceptos** | POO, Clases, Métodos, Encapsulación |
| **🛠️ Tecnología** | TypeScript |

## 📦 Entregables

### ✅ Archivos Requeridos
- `Hunter.ts` - Implementación de la clase cazador
- `Demon.ts` - Implementación de la clase demonio  
- `Battle.ts` - Lógica de combate
- `main.ts` - Ejemplo de uso

### 📏 Estándares de Código
- ❌ **Sin comentarios inline**
- ✅ **Código limpio y legible**
- ✅ **Nombres descriptivos**
- ✅ **Estructura modular**
- ✅ **Tipos TypeScript explícitos**

## 🚀 Cómo Empezar

1. **Fork** este repositorio
2. Crea tu solución en la carpeta `solution/`
3. Implementa las clases siguiendo las especificaciones
4. Prueba tu código con diferentes escenarios
5. ¡Comparte tu implementación!

---

<div align="center">

**¡Que comience la batalla! ⚔️👹**

*"El corazón de un ser humano es el que lo vuelve fuerte. Es la fuente de su poder."*  
— **Kyojuro Rengoku**

</div>