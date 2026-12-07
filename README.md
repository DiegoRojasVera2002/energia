# OptiWatt: home energy analytics and savings assistant

An interactive prototype of a dashboard that helps households understand and cut their electricity
bill: consumption analytics, a monthly forecast, a device inventory built through a chat assistant,
and concrete savings recommendations (in soles, for the Peruvian market).

🔗 **Live demo:** [energia-jade.vercel.app](https://energia-jade.vercel.app)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Chart.js](https://img.shields.io/badge/Chart.js-FF6384?logo=chartdotjs&logoColor=white)

## Modules

| Module | What it shows |
|---|---|
| **Dashboard** | Total consumption, estimated cost, peak hour, potential savings, efficiency score, carbon footprint and temperature factor |
| **Forecast** | Time-series projection for the month, predicted vs actual consumption, daily peaks |
| **Inventory assistant** | A chat flow (text or photo upload) that identifies a device, asks for its usage schedule and adds it to the inventory |
| **Recommendations** | Actionable tips, e.g. shift the washing machine to off-peak hours, flag a fridge with anomalous consumption, upgrade an inefficient blender, consider solar panels |

## How it's built

A single-page app in plain HTML, CSS and JavaScript, with no framework and no build step:

- **Chart.js** for four charts (time series, forecast, real vs estimated bars, daily peaks)
- Module navigation, inventory search and filters, photo upload with preview, toast notifications
- The assistant extracts device names and schedules from free text and turns them into inventory entries

> **Prototype scope:** consumption data and assistant replies are simulated in the browser to
> validate the product flow. The next step would be connecting real smart-meter data and an LLM
> for the assistant.

## Run locally

```bash
python3 -m http.server 8000   # then open http://localhost:8000
```

## Files

```
index.html   # layout and the four modules
styles.css   # design system (orange/green energy palette, responsive sidebar)
script.js    # charts, navigation, chat assistant, inventory and recommendations
```

---

Built by [Diego Rojas](https://github.com/DiegoRojasVera2002).
