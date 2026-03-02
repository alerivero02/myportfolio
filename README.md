# Portfolio de Alexander Rivero Molina

Portfolio personal moderno y minimalista con carrusel 3D interactivo de tecnologías y minijuegos.

## 🚀 Características

- **Diseño Moderno**: Interfaz limpia y elegante con gradientes y animaciones suaves
- **Carrusel 3D**: Navegación interactiva de tecnologías con efecto 3D
- **Minijuegos**: Cada tecnología tiene un minijuego único en la parte trasera de su card:
  - **React**: Component Matching Game
  - **Node.js**: Server Request Handler
  - **Python**: Snake Game
  - **SQL**: Query Builder
  - **KNX**: Light Control Puzzle
  - **IoT**: Device Connection Game
- **Responsive**: Diseño adaptativo para todos los dispositivos
- **Animaciones**: Transiciones suaves con Framer Motion

## 🛠️ Tecnologías Utilizadas

- React 18
- TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- Lucide React (iconos)

## 📦 Instalación

```bash
# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm run dev

# Construir para producción
npm run build

# Preview de producción
npm run preview
```

## 📂 Proyectos destacados

### RegisMAC – Sistema de Gestión de Producción

En la sección de proyectos se incluye **RegisMAC**, un sistema de gestión de producción industrial con:

- Panel de control de máquinas y estados de producción.
- Gestión de materiales, órdenes y tests de calidad.
- Integración original con backend Node.js/Express, PostgreSQL y ESP32.

Para el portfolio se referencia una **demo frontend** de RegisMAC:

- El proyecto `regismac` contiene un modo demo (`VITE_DEMO_MODE=true`) que simula datos en el frontend.
- El portfolio enlaza esa demo mediante el botón **“Demo”** del proyecto RegisMAC en la sección de proyectos.


## 📝 Configuración

### Agregar tu foto de perfil

Coloca tu foto de perfil en `public/profile.jpg` para que aparezca en la sección Hero.

### Personalizar información de contacto

Edita `src/components/Contact.tsx` para actualizar tus datos de contacto.

### Agregar nuevas tecnologías

Edita `src/data/technologies.ts` para agregar más tecnologías al carrusel.

## 🎮 Minijuegos

Cada tecnología tiene su propio minijuego que demuestra habilidades relacionadas:

- **React**: Empareja componentes correctamente
- **Node.js**: Procesa peticiones HTTP antes de que lleguen al final
- **Python**: Juego clásico de Snake
- **SQL**: Construye queries SQL correctas
- **KNX**: Configura luces según patrones
- **IoT**: Conecta dispositivos al hub central

## 📄 Licencia

Este proyecto es de uso personal.
