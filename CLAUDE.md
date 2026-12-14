# Plantilla de webs para clientes

Cada web nueva de cliente parte de este repo. El objetivo: webs que no parezcan "hechas por IA".

## Método (siempre en este orden)

1. **Referencias.** Lee `referencias/` (brief, capturas, logo, fotos). Si falta el brief, pregunta
   qué vende el cliente, para quién y qué acción debe hacer el visitante. No diseñes a ciegas.
2. **Dirección.** Para una web nueva usa `/design-taste-frontend` (Taste Skill) o
   `/impeccable shape`. Ejecuta `/impeccable init` una vez por proyecto para crear `PRODUCT.md`.
3. **Construir** en `site/` (HTML/CSS/JS estático por defecto; un framework solo si el cliente lo pide).
4. **Revisar en el navegador, no a ojo.** Arranca `npm run dev` y luego `npm run shots`, y mira las
   capturas de `capturas/` (escritorio, tablet, móvil). También tienes el MCP de Playwright para
   navegar la página. Corrige lo que veas y vuelve a capturar.
5. **Pulir.** `/impeccable critique` y `/impeccable audit`, luego `/impeccable polish`.
   Para movimiento: `/emil-design-eng`, `/review-animations`, `/remove-animations`.
   Antes de entregar: `/break-ui` (datos extremos) y `npm run test:visual`.

## Reglas

- Nada de los clichés de IA: degradados violeta a azul, Inter para todo, tarjetas dentro de tarjetas,
  iconos en cuadrado redondeado sobre cada título, texto gris sobre fondo de color.
- Textos reales del cliente. No inventes cifras, testimonios ni clientes; marca lo que falte como `[PENDIENTE]`.
- Fotos reales del cliente siempre que existan. Si no, fotos con licencia y crédito.
- Las animaciones deben servir a algo, ser cortas e interrumpibles, y respetar `prefers-reduced-motion`.
- Móvil primero: sin scroll horizontal, objetivos táctiles de al menos 44px.
- Una entrega no está terminada sin capturas revisadas en las tres vistas.

## Skills incluidas

- `design-taste-frontend` (Taste Skill, MIT): sistema completo para webs de empresa con criterio.
- `impeccable` (Apache 2.0): 23 comandos para dirigir, revisar y pulir el diseño.
- Skills de Emil Kowalski (MIT): animación e interacción (`emil-design-eng`, `animate`, `choreograph`, etc.).

Versiones exactas en `third_party_licenses/VERSIONS.txt`.

## Instalación en una máquina nueva

```bash
npm run setup        # instala Playwright y Chromium
```
