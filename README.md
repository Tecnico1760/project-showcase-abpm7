# VPS — Vue Product Showcase

> Catálogo de productos de Alta Fidelidad

Repositorio : https://github.com/Tecnico1760/project-showcase-abpm7.git

## Stack Tecnológico

| Tecnología | Versión | Uso |
|---|---|---|
| Vue.js | ^3.4 | Framework principal |
| Pinia | ^2.1 | Gestión de estado (stores modulares) |
| Vue Router | ^4.2 | Navegación SPA |
| Axios | ^1.6 | Peticiones HTTP |
| Bootstrap | ^5.3 | Utilidades CSS base |
| Vite | ^5.0 | Build tool y dev server |
| Cypress | ^13.6 | Testing E2E |

## Estructura del Proyecto

```
vps-project/
├── public/               # Assets estáticos
├── src/
│   ├── assets/
│   │   └── main.css      # Variables CSS y estilos globales
│   ├── components/
│   │   ├── AppHeader.vue     # Header con navegación y carrito
│   │   ├── AppFooter.vue     # Footer
│   │   ├── ProductCard.vue   # Componente <producto-card>
│   │   ├── ProductList.vue   # Lista dinámica con filtros
│   │   ├── ProductModal.vue  # Modal de detalle
│   │   └── CartDrawer.vue    # Carrito lateral + checkout
│   ├── router/
│   │   └── index.js      # Rutas con guards de autenticación
│   ├── stores/
│   │   ├── auth.js        # Store de autenticación
│   │   ├── products.js    # Store de productos + getters
│   │   ├── filters.js     # Store de filtros
│   │   ├── favorites.js   # Store de favoritos
│   │   └── cart.js        # Store del carrito
│   ├── views/
│   │   ├── IntroView.vue  # Splash + animaciones + login
│   │   ├── CatalogView.vue # Vista del catálogo
│   │   └── CartView.vue    # Vista del carrito
│   ├── App.vue            # Componente raíz
│   └── main.js            # Bootstrap de la app
├── cypress/               # Tests E2E
├── index.html
├── vite.config.js
└── package.json
```

## Instalación

```bash
# Instalar dependencias
npm install

# Servidor de desarrollo
npm run dev

# Build de producción
npm run build

# Tests E2E
npm test
```

## Credenciales de Demo

| Correo | Contraseña |
|---|---|
| admin@vps.com | vps2024 |
| demo@vps.com | demo123 |

## Marcas Incluidas (20+)

**Cajas Acústicas:** Bowers & Wilkins, Sonus Faber, KEF, Focal, Dynaudio  
**Amplificadores:** McIntosh, Mark Levinson, Naim, Luxman, Pass Labs  
**Tornamesas:** Technics, Rega, Clearaudio, Pro-Ject  
**DAC:** Chord Electronics, dCS, Topping, iFi Audio  
**Cables:** Cardas Audio, Nordost, AudioQuest  
**Accesorios:** Ortofon, Shunyata Research, IsoAcoustics  

## Características

- ✅ Intro animada con efecto flotante y typewriter
- ✅ Login con validación y error visual (#EDE0A6 en fondo)
- ✅ Catálogo con filtros por categoría, búsqueda y ordenación
- ✅ Componente `<ProductCard>` con ciclos de vida (`onMounted`)
- ✅ Modal de detalle con selector de cantidad
- ✅ Carrito lateral con persistencia en sesión
- ✅ Proceso de checkout hasta botón "Comprar"
- ✅ Stores modulares: productos, filtros, favoritos, carrito, auth
- ✅ Getters computados en todos los stores
- ✅ Axios integrado (simula llamada API REST)
- ✅ Paleta base #D5EDA6 con derivados elegantes
- ✅ Tipografía Cormorant Garamond + DM Mono + Outfit
- ✅ Diseño responsive
