# Sabor & Fuego 🍔🔥

![React](https://img.shields.io/badge/React-19.3.1-61DAFB?style=flat&logo=react)
![Vite](https://img.shields.io/badge/Vite-8.3.6-646CFF?style=flat&logo=vite)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.3.5-38B2AC?style=flat&logo=tailwind-css)
![License](https://img.shields.io/badge/License-MIT-green)

Una aplicación web moderna y elegante para un restaurante ficticio, desarrollada como proyecto de portafolio profesional. Esta aplicación demuestra capacidades de desarrollo frontend con React, incluyendo gestión de estado, navegación, persistencia local y diseño responsive.

## 📸 Capturas de Pantalla

El proyecto incluye:
- Landing page profesional con hero section
- Catálogo gastronómico interactivo con filtros y búsqueda
- Sistema de carrito de compras funcional
- Gestión de favoritos con persistencia
- Página "Nosotros" con historia del restaurante
- Formulario de contacto con validación
- Diseño completamente responsive

## ✨ Funcionalidades

### 🏠 Página de Inicio
- Hero section con imagen destacada
- Sección de platos destacados
- Beneficios del restaurante
- Sección promocional
- Call-to-action buttons

### 🍽️ Menú Interactivo
- Catálogo con 18+ platos organizados por categorías
- Filtros por categoría (Hamburguesas, Parrilladas, Entradas, Bebidas, Postres)
- Buscador en tiempo real por nombre
- Modal de detalles del plato
- Botón de favoritos en cada plato
- Agregar al carrito directamente

### 🛒 Carrito de Compras
- Agregar y eliminar productos
- Incrementar/decrementar cantidades
- Cálculo automático de subtotal y total
- Persistencia mediante localStorage
- Botón para pedir por WhatsApp (configurable)
- Estado vacío con navegación al menú

### ❤️ Favoritos
- Guardar platos preferidos
- Persistencia mediante localStorage
- Vista de todos los favoritos
- Agregar al carrito desde favoritos
- Estado vacío con navegación al menú

### 📖 Nosotros
- Historia ficticia del restaurante
- Filosofía gastronómica
- Misión y valores
- Experiencia culinaria
- Contenido claramente identificado como demostración

### 📞 Contacto
- Formulario con validación de campos
- Información de contacto demostrativa
- Horarios de atención
- Sección de ubicación
- Preparado para integración con Formspree o EmailJS

### 🎨 Diseño y UX
- Identidad visual premium y moderna
- Paleta de colores: #111111 (fondo), #1A1A1A (secundario), #F97316 (acento naranja)
- Animaciones sutiles y transiciones
- Soporte para `prefers-reduced-motion`
- Scrollbar personalizado
- Estados hover en botones y tarjetas

## 🛠️ Tecnologías

- **React 19.3.1** - Biblioteca UI
- **Vite 8.3.6** - Build tool y dev server
- **Tailwind CSS 4.3.5** - Framework CSS
- **React Router DOM 7.18.5** - Enrutamiento
- **Lucide React 1.74.0** - Iconos
- **Node.js 20.20.1** - Runtime JavaScript

## 📁 Estructura del Proyecto

```
sabor-fuego/
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── home/
│   │   │   ├── Hero.jsx
│   │   │   ├── FeaturedDishes.jsx
│   │   │   ├── Benefits.jsx
│   │   │   └── PromoSection.jsx
│   │   ├── layout/
│   │   │   ├── Navbar.jsx
│   │   │   └── Footer.jsx
│   │   ├── menu/
│   │   │   ├── DishCard.jsx
│   │   │   ├── DishModal.jsx
│   │   │   ├── CategoryFilter.jsx
│   │   │   └── MenuSearch.jsx
│   │   └── ui/
│   ├── context/
│   │   └── RestaurantContext.jsx
│   ├── data/
│   │   └── dishes.js
│   ├── hooks/
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Menu.jsx
│   │   ├── About.jsx
│   │   ├── Cart.jsx
│   │   ├── Favorites.jsx
│   │   ├── Contact.jsx
│   │   └── NotFound.jsx
│   ├── utils/
│   │   ├── storage.js
│   │   ├── formatCurrency.js
│   │   └── config.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── README.md
└── vite.config.js
```

## 📋 Requisitos

- Node.js 20.20.1 o superior
- npm 10.8.2 o superior

## 🚀 Instalación

1. Clona el repositorio:
```bash
git clone https://github.com/CrisDa7/sabor-fuego.git
cd sabor-fuego
```

2. Instala las dependencias:
```bash
npm install
```

## 💻 Ejecución Local

### Modo Desarrollo
```bash
npm run dev
```
La aplicación estará disponible en `http://localhost:5173/sabor-fuego/`

### Compilación para Producción
```bash
npm run build
```
Los archivos compilados se generarán en el directorio `dist/`.

### Preview de Producción
```bash
npm run preview
```

## 🌐 Despliegue en GitHub Pages

El proyecto está configurado para desplegarse en GitHub Pages con la ruta base `/sabor-fuego/`.

### Configuración Automática con GitHub Actions

El workflow en `.github/workflows/deploy.yml` se encarga de:
- Compilar el proyecto
- Desplegar automáticamente en GitHub Pages
- Activarse en cada push a la rama `main`

### Despliegue Manual

1. Compila el proyecto:
```bash
npm run build
```

2. Sube el contenido de `dist/` a la rama `gh-pages` o configura GitHub Pages para usar la carpeta `dist` de la rama `main`.

## ⚙️ Configuración de WhatsApp

Para habilitar el pedido por WhatsApp, edita el archivo `src/utils/config.js`:

```javascript
export const config = {
  whatsapp: {
    number: '1234567890', // Tu número de WhatsApp (sin + ni espacios)
    enabled: true // Cambia a true para habilitar
  },
  // ... resto de configuración
};
```

## ⚠️ Limitaciones Actuales

Este es un proyecto de demostración para portafolio. Las siguientes limitaciones son intencionales:

- **No se procesan pagos reales** - El carrito es una simulación
- **Formulario de contacto** - No envía mensajes reales (preparado para Formspree/EmailJS)
- **WhatsApp** - Deshabilitado por defecto hasta que se configure un número real
- **Contenido ficticio** - Historia del restaurante, horarios y datos de contacto son demostrativos
- **Imágenes** - Se utilizan imágenes de Unsplash para demostración
- **Sin backend** - Toda la persistencia es local (localStorage)

## 🔒 Seguridad y Vulnerabilidades

### Vulnerabilidades de Dependencias

El proyecto actualmente reporta 5 vulnerabilidades de alta severidad relacionadas con `picomatch`, `fdir`, `tinyglobby` y Vite. Estas son dependencias transitivas de Vite y sus plugins.

**Nota:** `npm audit fix --force` propose instalar Vite 6.2.7, lo cual sería un cambio mayor de versión. No se ha aplicado este fix automáticamente.

Para revisar las vulnerabilidades:
```bash
npm audit
```

### Buenas Prácticas de Seguridad

- No se incluyen secretos ni credenciales en el repositorio
- Uso de HashRouter para GitHub Pages (evita problemas de enrutamiento)
- Validación de inputs en el formulario de contacto
- Sanitización básica de datos (localStorage)
- Sin API keys expuestas

## 🎯 Propósito de Portafolio

Este proyecto fue desarrollado como demostración de capacidades profesionales en desarrollo frontend, incluyendo:

- Arquitectura de componentes React
- Gestión de estado con Context API
- Enrutamiento con React Router
- Diseño responsive con Tailwind CSS
- Persistencia local
- Accesibilidad web (ARIA, navegación por teclado, preferencias de movimiento)
- Optimización de rendimiento
- Buenas prácticas de código

## 📝 Créditos de Imágenes

Las imágenes utilizadas en este proyecto son de Unsplash:
- [Unsplash](https://unsplash.com) - Banco de imágenes gratuitas de alta calidad

Las imágenes se utilizan únicamente para fines demostrativos y educativos.

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia [MIT](LICENSE).

## 👨‍💻 Autor

Desarrollado por [CrisDa7](https://github.com/CrisDa7) como proyecto de portafolio profesional.

---

**Nota:** Este es un proyecto ficticio para demostración de habilidades de desarrollo. Sabor & Fuego no es un restaurante real.
