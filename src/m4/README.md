# M4: Estructuras de Datos y Algoritmos Básicos

## 📖 Descripción
Este módulo enseña estructuras de datos fundamentales y algoritmos básicos usando el contexto del inventario y gestión de cazadores de demonios.

## 🎯 Objetivos de Aprendizaje
- Manipulación de arrays y Sets
- Algoritmos de ordenamiento
- Algoritmos de búsqueda (lineal vs binaria)
- Análisis de complejidad algorítmica
- Deduplicación de datos

## 📁 Archivos
- `inventory.ts` - Gestión y optimización de inventario
- `hunters.ts` - Administración de cazadores con algoritmos de búsqueda

## 🎒 Gestión de Inventario (`inventory.ts`)

### Función Principal
```typescript
optimizeInventory(items: string[]): string[]
```

### Características
- **Deduplicación**: Elimina elementos duplicados usando `Set`
- **Ordenamiento**: Ordena alfabéticamente usando `localeCompare()`
- **Optimización**: Convierte arrays desordenados con duplicados en listas limpias

### Ejemplo de Uso
```typescript
const inventory = ["Nichirin Blade", "Healing Herb", "Nichirin Blade", "Paper Charm"];
const optimized = optimizeInventory(inventory);
// Resultado: ["Healing Herb", "Nichirin Blade", "Paper Charm"]
```

### Demo Interactivo
La función `runInventoryDemo()` muestra:
- Estado inicial del inventario con duplicados
- Estado final después de la optimización
- Explicación del proceso de limpieza

## ⚔️ Gestión de Cazadores (`hunters.ts`)

### Tipo de Datos
```typescript
type Hunter = {
  name: string;
  rank: string;
}
```

### Funciones Implementadas

#### `addHunter(hunter: Hunter): void`
- Añade un cazador al array
- Mantiene el array **automáticamente ordenado** por nombre
- Usa `localeCompare()` para ordenamiento correcto

#### `findHunterLinear(name: string): Hunter | undefined`
- Implementa **búsqueda lineal** O(n)
- Recorre todos los elementos hasta encontrar coincidencia
- Útil para arrays pequeños o no ordenados

#### `findHunterBinary(name: string): Hunter | undefined`
- Implementa **búsqueda binaria** O(log n)
- Requiere array ordenado
- Más eficiente para datasets grandes
- Divide el espacio de búsqueda por la mitad en cada iteración

### Cazadores Iniciales
```typescript
[
  { name: "Inosuke", rank: "Mizunoto" },
  { name: "Tanjiro", rank: "Kanoe" },
  { name: "Zenitsu", rank: "Mizunoto" }
]
```

### Demo Interactivo
La función `runHuntersDemo()` demuestra:
1. **Añadir** nuevo cazador (Nezuko)
2. **Mostrar** array ordenado automáticamente
3. **Comparar** búsqueda lineal vs binaria
4. **Explicar** cuándo usar cada algoritmo

## 📊 Análisis de Complejidad

### Búsqueda Lineal
- **Complejidad**: O(n)
- **Mejor caso**: O(1) - elemento en primera posición
- **Peor caso**: O(n) - elemento al final o no existe
- **Cuándo usar**: Arrays pequeños, datos no ordenados

### Búsqueda Binaria
- **Complejidad**: O(log n)
- **Prerrequisito**: Array debe estar ordenado
- **Ventaja**: Mucho más rápida para datasets grandes
- **Cuándo usar**: Arrays grandes y ordenados

### Ejemplo de Eficiencia
```
Para 1,000,000 elementos:
- Búsqueda lineal: hasta 1,000,000 comparaciones
- Búsqueda binaria: máximo 20 comparaciones
```

## 🔧 Algoritmos Utilizados

### Deduplicación con Set
```typescript
const uniqueItems = [...new Set(items)];
```
- Elimina automáticamente duplicados
- Preserva orden de inserción
- O(n) complejidad

### Ordenamiento Alfabético
```typescript
array.sort((a, b) => a.localeCompare(b));
```
- Maneja correctamente caracteres especiales
- Sensible a configuración regional
- O(n log n) complejidad

### Inserción Ordenada
```typescript
hunters.push(hunter);
hunters.sort((a, b) => a.name.localeCompare(b.name));
```
- Mantiene invariante de orden
- Permite búsquedas binarias eficientes

## 🚀 Uso del Módulo
```typescript
import { optimizeInventory } from './inventory';
import { addHunter, findHunterBinary } from './hunters';

// Optimizar inventario
const cleanItems = optimizeInventory(['Sword', 'Potion', 'Sword']);

// Gestionar cazadores
addHunter({ name: 'Rengoku', rank: 'Pillar' });
const found = findHunterBinary('Rengoku');
```

## 🧪 Testing
Ambos archivos incluyen tests exhaustivos que verifican:
- **Funcionalidad correcta** de todos los algoritmos
- **Cases edge** como arrays vacíos
- **Mantenimiento de orden** en operaciones
- **Comparación** entre algoritmos de búsqueda

## 💡 Aplicaciones Prácticas
- **Sistemas de inventario** en videojuegos
- **Bases de datos** pequeñas en memoria
- **Listas de contactos** o directorios
- **Sistemas de búsqueda** simples
- **Optimización** de listas de elementos