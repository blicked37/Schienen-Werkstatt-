# Schienen-Werkstatt

Planer und STL-Generator für Holzeisenbahn-Schienen (Brio-kompatibel): Strecke zusammenstecken, in 2D/3D ansehen und alle Teile als STL für den 3D-Drucker herunterladen. Läuft komplett im Browser, auch offline, als installierbare Web-App.

App: https://blicked37.github.io/schienen-werkstatt/

## Fremde Bibliotheken (unter `vendor/`)
- three.js 0.160.0 – MIT-Lizenz
- polygon-clipping 0.15.7 – MIT-Lizenz
- JSZip 3.10.1 – MIT-Lizenz
- `schrift.json`: Droid Sans Bold (Teilmenge, aus den three.js-Beispielen) – Apache-Lizenz 2.0

## Update
`index.html` wird mit `bau_app.py <Version>` aus der Artefakt-Fassung erzeugt; dabei wird auch die Cache-Version im `sw.js` hochgezählt.
