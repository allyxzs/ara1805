# ARA 1805 · Bike Commute Planner

[English](README.md) · [Português](README.pt-BR.md) · **Español**

![ARA 1805 Bike Commute Planner demo](assets/demo.gif)

<img src="assets/logo.svg" alt="ARA 1805 logo" width="96" align="left">

**Tu pedaleo al trabajo como un carril verde: ritmo ajustado, hora de salir, calorías y el equipo que pide el tiempo.**

<br clear="left">

![ARA 1805 page](assets/print.png)

## Qué hace

- **Tiempo de pedaleo ajustado** — tu velocidad de crucero corregida por subida, viento en contra y lluvia, más un margen para paradas, para que la estimación no sea el mejor caso.
- **Hora de salir** — calculada hacia atrás desde tu hora de llegada, con 10 minutos de margen; parciales cada cuarto muestran dónde deberías estar.
- **Equipo según el tiempo** — luces de noche o con lluvia, chubasquero, agua en trayectos largos o calurosos, guantes con frío, kit de reparación más allá de 10 km.
- **Página de carril bici trilingüe** — interfaz completa en inglés, portugués y español, con la elección guardada en esta máquina.

## Demo

Demo determinista sin conexión (datos ficticios fijos). Ejecútala con:

```sh
./bin/ara1805 demo
```

```text
ARA 1805 Bike Commute Planner — demo (8.5 km, arrive 08:30)
leave by 07:45, ride 35 min at 16.8 km/h adjusted
calories 267 kcal, effort moderate
gear: helmet, lock, water
```

Gráfico generado por la propia herramienta (comando `grafico`, determinista byte a byte):

![ARA 1805 chart](assets/grafico.svg)

## Cómo ejecutarlo

Cero dependencias — solo la biblioteca estándar de TypeScript. La página sirve únicamente en `127.0.0.1:18050`:

```sh
./bin/ara1805 serve   # http://127.0.0.1:18050
```

CLI: `demo`, `plan exemplo/ride.json`, `grafico [ruta]`, `serve`, `--version`. La `demo` acepta `--lang en|pt|es` en el encabezado.

## API

`GET /api/health` → JSON de salud · `GET /api/demo` → resultado de la demo · `POST /api/plan` con cuerpo JSON como `exemplo/ride.json` → JSON de resultado.

## Pruebas

```sh
make check
```

Las pruebas cubren las matemáticas del dominio, la API HTTP y los tres idiomas (mismo conjunto de claves i18n en EN/PT/ES, selector de idioma, tres README enlazados).

## Privacidad

Todo se ejecuta en tu máquina. Sin cuenta, sin telemetría, sin red externa, sin CDN. La única preferencia guardada es el idioma, en el localStorage del navegador.

## Límites honestos

Límites honestos: este planificador no conoce tus calles, semáforos, obras ni el tiempo real — ajusta los números que escribes con factores fijos. La lista de equipo es un recordatorio, no una garantía de seguridad; sigue las normas locales de tráfico y usa luces y casco como exige tu ciudad.

## Licencia

MIT © 2026 allyxzs. Ver [LICENSE](LICENSE).
