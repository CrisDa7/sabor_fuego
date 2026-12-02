# Sabor & Fuego

Aplicación web gastronómica demostrativa desarrollada por
**CK Systems — Ingeniería de software e innovación digital.**

## Demostración

https://crisda7.github.io/sabor_fuego/

## Funcionalidades

- Interfaz moderna y responsive.
- Hero interactivo con selección de hamburguesas.
- Catálogo gastronómico de 18 productos.
- Búsqueda y filtros por categorías.
- Detalles de productos mediante ventanas modales.
- Carrito de compras con cálculo automático de totales.
- Favoritos y persistencia local.
- Pedidos y consultas mediante WhatsApp.
- Imágenes locales optimizadas en formato WebP.
- Navegación con carga diferida de páginas.

## Tecnologías

| Tecnología | Aplicación |
|---|---|
| React 19 | Interfaz de usuario |
| TypeScript | Tipado estricto |
| Vite 8 | Desarrollo y compilación |
| Tailwind CSS 4 | Diseño responsive |
| React Router 7 | Navegación |
| Lucide React | Iconografía |
| Vitest | Pruebas automatizadas |
| ESLint | Calidad de código |
| GitHub Actions | Integración y despliegue |
| GitHub Pages | Alojamiento |

## Arquitectura

```text
public/
  images/
    hero/
    products/
src/
  components/
  context/
  data/
  hooks/
  pages/
  services/
  styles/
  tests/
  types/
  utils/
```

La aplicación separa la interfaz, la lógica de negocio,
los servicios, los tipos y la gestión del estado.

## Instalación

Requisitos: Node.js 24 y npm.

```bash
git clone https://github.com/CrisDa7/sabor_fuego.git
cd sabor_fuego
npm ci
npm run dev
```

## Comandos disponibles

```bash
npm run dev
npm run typecheck
npm run lint
npm run test
npm run test:coverage
npm run build
npm run preview
npm audit
```

## Calidad de software

- TypeScript en modo estricto.
- 21 pruebas unitarias de carrito y favoritos.
- Validación de datos almacenados localmente.
- Control de cantidades y cálculo monetario.
- Auditoría de dependencias.
- Validaciones automatizadas antes del despliegue.

## Configuración

La configuración de WhatsApp se encuentra en:

`src/utils/config.ts`

El catálogo de productos se administra desde:

`src/data/dishes.ts`

## Despliegue

El proyecto utiliza GitHub Actions y GitHub Pages.
Los cambios enviados a main activan el flujo de despliegue.

## Alcance

Sabor & Fuego es un restaurante ficticio creado como
demostración comercial de desarrollo frontend.

No incluye backend, base de datos remota, procesamiento
de pagos ni gestión real de pedidos.

Los mensajes de WhatsApp requieren confirmación del usuario.

## Recursos visuales

Fotografías de catálogo procedentes de Unsplash y recursos
del Hero generados mediante inteligencia artificial.

Los recursos de terceros conservan sus respectivas licencias.
Las fotografías son ilustrativas.

## Desarrollo

**CK Systems**

Ingeniería de software e innovación digital.

Repositorio: https://github.com/CrisDa7/sabor_fuego
