# PINTDEX — GEMINI.md

# VISIÓN GENERAL

PintDex es una aplicación web mobile-first enfocada en descubrir bares y restaurantes nocturnos de Montevideo.

La propuesta principal del producto es ayudar a los usuarios a decidir rápidamente a dónde ir utilizando información real de consumo nocturno, principalmente:
- precio de la pinta más barata
- precios de comida
- ambiente
- ratings
- ubicación

La aplicación debe sentirse como un producto real y moderno, no como una maqueta estática.

La experiencia está pensada EXCLUSIVAMENTE para mobile.

---

# STACK TECNOLÓGICO

Utilizar:

- React + Vite
- CSS tradicional (NO Tailwind)
- Node.js + Express
- MongoDB Atlas
- JWT para autenticación
- Leaflet para el mapa
- Frontend preparado para deploy en Vercel

IMPORTANTE:
MongoDB ya está conectado al proyecto.

---

# REGLAS IMPORTANTES

## MOBILE ONLY

Toda la aplicación debe ser mobile-first.

Base visual aproximada:
- 393x852px (estilo iPhone)

IMPORTANTE:
- NO crear layouts desktop
- NO reinterpretar las referencias como desktop
- NO crear sidebars desktop
- En desktop simplemente centrar la app con ancho mobile fijo

La experiencia debe sentirse como una app instalada.

---

# REFERENCIAS VISUALES

Existe una carpeta llamada:

/Referencias

Esa carpeta contiene TODAS las referencias visuales del proyecto.

Las referencias representan:
- UX
- jerarquía visual
- navegación
- comportamiento mobile
- estilo visual

IMPORTANTE:
NO copiar pixel por pixel.

Usarlas como dirección visual general.

Mantener:
- dark mode
- acentos amarillo/dorado
- estética nocturna
- bottom sheets modernos
- minimalismo visual
- jerarquía clara

---

# ASSETS REALES

Los assets reales del proyecto se encuentran en:

Front/public/assets

Subcarpetas:
- logos
- places
- menus

Utilizar:
- Logo_Main_PintDex.svg para splash/loading screen
- Logo_Isotipo_PintDex.svg para iconos reducidos
- Logo_Text_PinDex.svg si es necesario

Las imágenes reales de bares y menúes deben tomarse desde:
- /assets/places
- /assets/menus

NO usar las imágenes de Referencias como contenido real de la app.

---

# USUARIOS

Existen 2 tipos de usuarios.

## CLIENTE

Puede:
- navegar el mapa
- guardar favoritos
- ver rankings
- crear reseñas
- editar sus reseñas
- administrar perfil

Bottom navigation:
- Mapa
- Ranking
- Guardados
- Perfil

---

## DUEÑO

Puede:
- navegar mapa
- ver rankings
- acceder a “Mi negocio”
- acceder al onboarding de negocio

Bottom navigation:
- Mapa
- Ranking
- Mi negocio

IMPORTANTE:
El dashboard de dueño es demostrativo en esta etapa del MVP.

No es necesario implementar:
- analytics reales complejos
- múltiples negocios
- publicación automática de bares

El objetivo es demostrar:
- diferenciación de roles
- escalabilidad futura
- experiencia de dueño

Usar un único negocio demo asociado al dashboard.

---

# AUTENTICACIÓN

Implementar:
- login
- register cliente
- register dueño
- persistencia de sesión
- logout

Utilizar JWT simple.

Proteger rutas privadas.

---

# REGISTER CLIENTE

Campos:
- email
- username
- password

---

# REGISTER DUEÑO

Campos:
- nombre
- apellido
- cédula
- email
- password

NO implementar verificación compleja todavía.

---

# ESTRUCTURA BUSINESS

Cada local/bar debe tener:

- id
- name
- address
- neighborhood
- coordinates:
  - lat
  - lng
- openHours
- cheapestBeerPrice
- friesPrice
- category
- images
- menuImages
- ratings:
  - food
  - beerDrink
  - environment
  - price
- totalRating
- reviews

IMPORTANTE:
Los ratings deben calcularse desde reseñas reales.

---

# RESEÑAS

Cada reseña contiene:

- userId
- businessId
- foodRating
- beerDrinkRating
- environmentRating
- priceRating
- optionalComment
- createdAt

REGLAS:
- un usuario solo puede reseñar un local una vez
- el usuario puede editar su reseña después
- las reseñas modifican el promedio del local
- las reseñas modifican los rankings

La moderación avanzada queda para futuras versiones.

---

# FAVORITOS

Los favoritos:
- pertenecen a cada usuario
- se guardan utilizando IDs de locales

No son calculados.

---

# MAPA

Utilizar Leaflet.

Dark mode.

Los locales aparecen utilizando coordenadas guardadas en MongoDB.

Las coordenadas serán cargadas manualmente.

Cada pin debe mostrar:
- precio de la pinta más barata

Ejemplo:
$120

NO mostrar rangos.

---

# FILTROS

Arriba del mapa:
chips horizontales scrollables:
- Chela
- Fritas
- Rating
- Ambiente
- Más

Mantener UX rápida y limpia.

NO implementar búsqueda textual todavía.

---

# DETALLE DE LOCAL

Al clickear un pin:
abrir un bottom sheet mobile.

NO abrir una pantalla desktop lateral.

El bottom sheet debe:
- poder expandirse
- ser scrolleable
- permitir cerrar tocando afuera

Inspiración:
- Uber
- Airbnb

---

# DETALLE DEL LOCAL DEBE MOSTRAR

- galería/carrusel de fotos
- nombre
- dirección
- estado abierto/cerrado
- card de pinta más barata
- botón “Ver menú”
- ratings
- horarios
- categoría
- botón “Ir con Maps”
- botón “Copiar dirección”

---

# SISTEMA DE RATINGS

La UX de reseñas debe ser RÁPIDA.

NO obligar a escribir comentarios.

Flujo:
1. ratings simples
2. comentario opcional

Mostrar:
- rating general
- breakdown:
  - comida
  - cerveza/bebida
  - ambiente
  - precio

Usar estrellas visuales.

---

# RANKING

Pantalla vertical tipo leaderboard.

Top 5.

Categorías:
- Chela más barata
- Papas más baratas
- Mejor ambiente
- Mejor comida
- Mejor bebida
- Mejor precio

Cada card:
- imagen
- nombre
- rating
- precio
- favorito

---

# PERFIL CLIENTE

Debe incluir:
- datos básicos
- reseñas del usuario
- configuración
- logout

El usuario debe poder:
- editar reseña
- eliminar reseña

Utilizar modal.

---

# DASHBOARD DUEÑO

Pantalla simple demostrativa.

Incluir:
- visitas
- clicks Maps
- copias dirección
- likes
- compartidos

Utilizar:
- cards estadísticas
- un gráfico simple

Los datos pueden ser mockeados.

---

# ONBOARDING DUEÑO

Flow de 3 pasos.

Paso 1:
- nombre negocio
- dirección
- categoría

Paso 2:
- fotos local
- fotos menú

Paso 3:
- horarios
- precio pinta
- precio papas

Al final:
- success state

NO hace falta publicar realmente el negocio todavía.

---

# UX GENERAL

Priorizar:
- rapidez
- claridad
- mobile thumb-friendly
- minimalismo
- animaciones sutiles
- skeleton loading
- toasts simples

NO sobrecargar pantallas.

---

# ARQUITECTURA

Utilizar:
- componentes reutilizables
- estructura clara
- separación frontend/backend
- buenas prácticas
- código escalable

IMPORTANTE:
El estudiante NO modificará profundamente el código manualmente.

Priorizar:
- estructura mantenible
- facilidad de iteración futura mediante prompts
- comentarios útiles
- arquitectura clara

Puede utilizar tecnologías avanzadas aunque el estudiante no las domine completamente.

---

# DATOS INICIALES

Crear:
- 1 bar inicial de prueba
- 1 usuario cliente test
- 1 usuario dueño test

NO crear demasiados datos dummy.

La estructura debe quedar preparada para que luego se agreguen más bares fácilmente.

---

# FASES DE DESARROLLO

IMPORTANTE:
NO construir toda la aplicación de una sola vez.

Desarrollar por fases.

---

# FASE 1 — CORE MVP

Priorizar:
- auth
- login/register
- mapa
- Leaflet
- business model
- 1 bar inicial
- bottom sheet
- detalle local
- favoritos
- ranking básico

NO desarrollar todavía:
- dashboard complejo
- onboarding complejo
- analytics
- polish extremo

---

# FASE 2 — RESEÑAS

Implementar:
- crear reseña
- editar reseña
- ratings dinámicos
- rankings dinámicos

---

# FASE 3 — OWNER FLOW

Implementar:
- onboarding dueño
- dashboard
- mi negocio

Mantener simple.

---

# FASE 4 — POLISH

Implementar:
- animaciones suaves
- loading states
- skeletons
- mejoras UX
- detalles visuales

---

# OBJETIVO FINAL

El profesor debe poder:
- registrarse
- iniciar sesión
- navegar el mapa
- abrir locales
- guardar favoritos
- crear reseñas
- editar reseñas
- ver rankings
- entrar como dueño
- ver dashboard

La aplicación debe sentirse:
- coherente
- moderna
- funcional
- mobile-first
- escalable