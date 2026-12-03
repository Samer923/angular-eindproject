# Instrumentencatalogus (Angular)

Webapplicatie om een catalogus van muziekinstrumenten te beheren. Eindproject voor het vak Web Front-end Frameworks aan UCLL.

## Functies

- Catalogus met alle instrumenten, met zoeken en filteren
- Detailpagina per instrument
- Instrument toevoegen en bewerken met reactieve formulieren en validatie
- Instrument verwijderen met bevestiging
- Over-ons-pagina

## Technologie

| Onderdeel | Gebruikt |
|---|---|
| Framework | Angular 21 met standalone components en routing |
| Formulieren | Reactive Forms met validatie |
| Data | HttpClient met een REST-API (json-server op `db.json`) |
| Styling | Bootstrap |
| Rendering | Angular SSR |

## Structuur

```
src/app/
├── components/   catalog, instrument-details, instrument-add, instrument-edit, instrument-delete, about-us
├── models/       Instrument-model
└── services/     InstrumentService (CRUD via HttpClient)
```

## Starten

```
npm install
npx json-server db.json --port 3000
```

Open daarna een tweede terminal:

```
npm start
```

De app draait op http://localhost:4200.
