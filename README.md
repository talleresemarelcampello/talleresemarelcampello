# Talleres EMAR El Campello

Web de Talleres EMAR El Campello, taller mecánico familiar en El Campello (Alicante)
desde 1982. Hecha con Astro y TypeScript, publicada en GitHub Pages.

Web: https://talleresemarelcampello.es

- Cinco idiomas: castellano, inglés, alemán, francés y valenciano.
- Formulario para pedir cita, presupuesto o hacer una consulta, que llega al correo
  del taller (y en el futuro a Trello).
- Sin cookies de terceros sin consentimiento; sin analítica.

```bash
npm ci
npm run dev        # http://localhost:4321
npm run test:all   # tipos, estilo y todos los tests
```

Para trabajar en ella (personas o agentes): [AGENTS.md](AGENTS.md).
Decisiones técnicas: [docs/adr](docs/adr/README.md). Backend del formulario:
[apps-script/README.md](apps-script/README.md).
