# 0009. Comparativa con talleres medianos y grandes y hoja de ruta

- Estado: Aceptado
- Fecha: 2026-12-18

## Contexto

Se revisó qué ofrecen online las redes grandes y talleres medianos para decidir qué
incorporar. Fuentes consultadas el 18/12/2026:

- [Midas](https://www.midas.es/): cita previa online, «calcular precio» de servicios y
  de la revisión oficial (pide matrícula o marca/modelo, km y tipo de cambio), presupuesto
  por correo, promociones, financiación, coche de cortesía, preguntas frecuentes, blog,
  valoración media de Google en portada, «presupuesto igual a la factura».
- [Midas › revisión oficial](https://www.midas.es/mantenimiento-coche/la-revision-oficial-y-el-mantenimiento):
  explica que la revisión en taller independiente mantiene la garantía del fabricante.
- [Bosch Car Service › pide cita](https://www.boschcarservice.com/es/es/pide-cita/): buscador
  de talleres, elección de servicio, correo de confirmación con enlace para ver o cancelar.
- [Bosch Car Service Talleres de las Heras](https://boschcarservicedelasheras.es/cita-previa/)
  (taller mediano): formulario con nombre, correo, teléfono, matrícula, vehículo, fecha,
  hora de llegada, observaciones y privacidad; aviso de que la cita no está confirmada
  hasta que el taller la confirma.
- Norauto: páginas de [cita taller](https://www.norauto.es/c/47573-cita-taller.html),
  [Pre-ITV](https://www.norauto.es/c/49339-servicio-pre-itv.html) y
  [planes de mantenimiento](https://www.norauto.es/e/planes-mantenimiento.html) con precio
  (vistas en los resultados de búsqueda; la web no se dejó descargar).
- Garantía legal de las reparaciones: [Real Decreto 1457/1986, art. 16](https://www.boe.es/buscar/act.php?id=BOE-A-1986-18896)
  (3 meses o 2.000 km).

## Decisión: qué se incorpora ya

| Funcionalidad | Grandes | Antes | Ahora |
|---|---|---|---|
| Pedir cita online con servicio, día y franja | Sí | No (solo contacto) | Sí |
| Pedir presupuesto con datos del vehículo | Sí | No | Sí |
| Aviso «la cita no está confirmada hasta que te llamemos» | Sí | No | Sí |
| Acuse por correo al cliente | Sí | No | Sí (con Apps Script) |
| Botones de llamar y WhatsApp siempre visibles | Sí | Solo WhatsApp | Sí |
| «Cómo trabajamos» (presupuesto antes de reparar) | Sí | No | Sí |
| Garantía de las reparaciones | Sí | No | Sí (mínimo legal) |
| Preguntas frecuentes (garantía del fabricante, ITV, recogida) | Sí | No | Sí |
| Datos estructurados para Google (taller, horario, FAQ) | Sí | No | Sí |
| Gestión interna de solicitudes (tablero) | Sí | No | Preparado (Trello, ADR 0003) |

## Hoja de ruta: lo que falta y de qué depende

Ninguno de estos puntos se ha inventado en la web: necesitan datos o decisiones del taller.

1. **Fotos reales** del taller, el equipo y los trabajos (hoy son de banco de imágenes).
2. **Reseñas de Google**: mostrar la valoración y un botón «Déjanos tu opinión» (necesita
   el enlace de la ficha de Google Business del taller).
3. **Precios orientativos «desde»** para servicios cerrados (cambio de aceite, Pre-ITV,
   carga de aire acondicionado).
4. **Ofertas de temporada** (revisión de verano/invierno, neumáticos).
5. **Coche de sustitución** y **financiación**, si el taller los ofrece.
6. **Recordatorio de ITV y revisión** por correo o WhatsApp (con consentimiento).
7. **Estado de la reparación** (diagnóstico, esperando piezas, listo) — encaja con Trello.
8. **Hoja de reclamaciones y cartel de precios** de la Comunitat Valenciana: confirmar
   qué información debe aparecer también en la web.
9. **Calendario de huecos libres** en tiempo real (hoy el taller confirma por teléfono).
