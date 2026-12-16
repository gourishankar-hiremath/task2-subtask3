# Community Asset and Youth Mapping

A small frontend prototype for mapping a simulated community centre and its community resources.

> **Prototype notice:** All resource names, locations, and contact details included in this project are fictional placeholders. They do not represent verified organisations, services, or real contacts.

## Features

- Interactive map powered by [Leaflet](https://leafletjs.com/) and OpenStreetMap tiles.
- Simulated centre marker and adjustable 8–10 km radius.
- Eight configurable resource types: Education, Healthcare, Skill Development, Sports, Community Centre, Library, Youth Support, and Other.
- Eight simulated sample resource records.
- Labelled resource markers with detail popups.
- Resource form with required-field, email, phone, and coordinate validation.
- Resource cards showing the submitted fields and a **View on Map** action.
- Responsive layout for smaller screens.

## Project files

```text
project-folder/
├── index.html
├── style.css
├── script.js
└── README.md
```

Keep the three application files in the same folder.

## Run locally

1. Download or clone this repository.
2. Open the project folder in Visual Studio Code.
3. Open `index.html` with the Live Server extension, or serve the folder using any local web server.
4. Keep an internet connection available so the Leaflet library and map tiles can load.

## Add a resource

1. Complete all fields in **Add New Resource**.
2. Choose a resource type from the dropdown.
3. Enter a fictional/sample address and contact details when testing.
4. Enter valid latitude and longitude values.
5. Select **Add Resource**.
6. The new resource appears in the resource list and on the map. Select its map marker or **View on Map** to inspect its details.

## Add another resource type

Edit the `RESOURCE_TYPES` array near the top of `script.js` and add a new string, for example:

```js
const RESOURCE_TYPES = [
  "Education",
  "Healthcare",
  "Skill Development",
  "Sports",
  "Community Centre",
  "Library",
  "Youth Support",
  "Other",
  "Transport"
];
```

The dropdown is populated from this array. Add a matching sample resource to the `resources` array if you want that type represented in the initial demo data.

## Data and limitations

This is a frontend-only demonstration. Resources added through the form are held in JavaScript memory and will be cleared when the page is refreshed. No database or permanent storage is connected. Use only fictional placeholder information until staff confirm that any real-world data is approved for this prototype.

The map uses external Leaflet and OpenStreetMap resources, so map display requires internet access.

## Suggested manual tests

- Confirm that all eight sample resources appear in the resource list and as labelled map markers.
- Open each marker popup and check its fields.
- Add a resource and confirm it appears in both places.
- Try invalid latitude/longitude values and confirm validation prevents submission.
- Change the centre coordinates and radius, then use **Reset** to restore the default centre.
- Check the layout at desktop and mobile widths.
