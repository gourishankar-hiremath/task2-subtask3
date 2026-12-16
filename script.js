script.js

const DEFAULT = {
  lat: 12.9716,
  lng: 77.5946,
  radiusKm: 9
};

const MIN_RADIUS = 8;
const MAX_RADIUS = 10;

let state = { ...DEFAULT };

let map;
let centreMarker;
let circle;
let resourceMarkers;

const resourceMarkerById = new Map();

// RESOURCE TYPES
// Add more types inside this array.

const RESOURCE_TYPES = [
  "Education",
  "Healthcare",
  "Skill Development",
  "Sports",
  "Community Centre",
  "Library",
  "Youth Support",
  "Other"
];

// SIMULATED RESOURCE DATA

let resources = [
  {
    id: 1,
    name: "Sample Learning Centre",
    type: "Education",
    address: "Sample Area 1",
    contact: "Sample Person 1",
    phone: "0000000001",
    email: "sample1@example.com",
    lat: 12.9760,
    lng: 77.5990,
    description: "Simulated educational support and learning activities."
  },
  {
    id: 2,
    name: "Sample Health Centre",
    type: "Healthcare",
    address: "Sample Area 2",
    contact: "Sample Person 2",
    phone: "0000000002",
    email: "sample2@example.com",
    lat: 12.9650,
    lng: 77.5880,
    description: "Simulated community health awareness resource."
  },
  {
    id: 3,
    name: "Sample Skill Centre",
    type: "Skill Development",
    address: "Sample Area 3",
    contact: "Sample Person 3",
    phone: "0000000003",
    email: "sample3@example.com",
    lat: 12.9820,
    lng: 77.5820,
    description: "Simulated skill development and training resource."
  },
  {
    id: 4,
    name: "Sample Sports Centre",
    type: "Sports",
    address: "Sample Area 4",
    contact: "Sample Person 4",
    phone: "0000000004",
    email: "sample4@example.com",
    lat: 12.9600,
    lng: 77.6020,
    description: "Simulated sports and recreational activities."
  },
  {
    id: 5,
    name: "Sample Community Library",
    type: "Library",
    address: "Sample Area 5",
    contact: "Sample Person 5",
    phone: "0000000005",
    email: "sample5@example.com",
    lat: 12.9740,
    lng: 77.5750,
    description: "Simulated reading and learning resource."
  },
  {
    id: 6,
    name: "Sample Community Centre",
    type: "Community Centre",
    address: "Sample Area 6",
    contact: "Sample Person 6",
    phone: "0000000006",
    email: "sample6@example.com",
    lat: 12.9860,
    lng: 77.6060,
    description: "Simulated shared space for community meetings."
  },
  {
    id: 7,
    name: "Sample Youth Support Desk",
    type: "Youth Support",
    address: "Sample Area 7",
    contact: "Sample Person 7",
    phone: "0000000007",
    email: "sample7@example.com",
    lat: 12.9530,
    lng: 77.5790,
    description: "Simulated youth guidance and support resource."
  },
  {
    id: 8,
    name: "Sample Community Resource Point",
    type: "Other",
    address: "Sample Area 8",
    contact: "Sample Person 8",
    phone: "0000000008",
    email: "sample8@example.com",
    lat: 12.9890,
    lng: 77.5700,
    description: "Simulated general-purpose community resource."
  }
];

// HTML ELEMENTS

const latInput = document.getElementById("lat");
const lngInput = document.getElementById("lng");

const radiusInput = document.getElementById("radius");
const radiusValue = document.getElementById("radiusValue");

const message = document.getElementById("message");
const mapElement = document.getElementById("map");

const centreForm = document.getElementById("centreForm");
const resetButton = document.getElementById("resetButton");

const resourceForm = document.getElementById("resourceForm");
const resourceList = document.getElementById("resourceList");
const resourceCount = document.getElementById("resourceCount");

const resourceType = document.getElementById("resourceType");
const resourceMessage = document.getElementById("resourceMessage");

// MESSAGE FUNCTION

function showMessage(element, text, success = false) {
  element.textContent = text;
  element.classList.toggle("success", success);
}

// VALIDATE COORDINATES

function validCoordinates(lat, lng) {
  return Number.isFinite(lat) &&
    Number.isFinite(lng) &&
    lat >= -90 && lat <= 90 &&
    lng >= -180 && lng <= 180;
}

// LOAD RESOURCE TYPES

function loadResourceTypes() {
  resourceType.innerHTML =
    '<option value="">Select Resource Type</option>';

  RESOURCE_TYPES.forEach(type => {
    const option = document.createElement("option");

    option.value = type;
    option.textContent = type;

    resourceType.appendChild(option);
  });
}

// CENTRE CONTROLS

function renderControls() {
  latInput.value = state.lat.toFixed(4);
  lngInput.value = state.lng.toFixed(4);

  radiusInput.value = state.radiusKm;
  radiusValue.textContent = state.radiusKm + " km";
}

function renderMap() {
  if (!map || !centreMarker || !circle) return;

  const centre = [state.lat, state.lng];

  centreMarker.setLatLng(centre);
  circle.setLatLng(centre);
  circle.setRadius(state.radiusKm * 1000);
}

function setCentre(lat, lng) {
  if (!validCoordinates(lat, lng)) {
    showMessage(
      message,
      "Please enter valid latitude and longitude."
    );

    return false;
  }

  state.lat = lat;
  state.lng = lng;

  renderControls();
  renderMap();

  showMessage(message, "Sample centre updated.", true);

  return true;
}

function setRadius(value) {
  const radius = Number(value);

  if (
    !Number.isFinite(radius) ||
    radius < MIN_RADIUS ||
    radius > MAX_RADIUS
  ) {
    showMessage(message, "Radius must be between 8 and 10 km.");
    return;
  }

  state.radiusKm = radius;
  radiusValue.textContent = radius + " km";

  renderMap();
}

// RESOURCE DETAIL POPUP

function createPopup(resource) {
  const container = document.createElement("div");

  const title = document.createElement("h3");
  title.textContent = resource.name;

  const fields = [
    ["Type", resource.type],
    ["Address", resource.address],
    ["Contact", resource.contact],
    ["Phone", resource.phone],
    ["Email", resource.email],
    ["Description", resource.description],
    ["Latitude", resource.lat],
    ["Longitude", resource.lng]
  ];

  container.appendChild(title);

  fields.forEach(([label, value]) => {
    const paragraph = document.createElement("p");

    const strong = document.createElement("strong");
    strong.textContent = label + ": ";

    paragraph.appendChild(strong);
    paragraph.appendChild(
      document.createTextNode(String(value))
    );

    container.appendChild(paragraph);
  });

  return container;
}

// DISPLAY RESOURCES ON MAP

function renderResourceMarkers() {
  if (!map || !resourceMarkers) return;

  resourceMarkers.clearLayers();
  resourceMarkerById.clear();

  resources.forEach(resource => {
    const marker = L.marker([
      resource.lat,
      resource.lng
    ]);

    marker.bindTooltip(resource.name, {
      permanent: true,
      direction: "top"
    });

    marker.bindPopup(createPopup(resource));

    marker.addTo(resourceMarkers);

    resourceMarkerById.set(resource.id, marker);
  });
}

// DISPLAY RESOURCE DETAILS

function renderResources() {
  resourceList.innerHTML = "";

  resourceCount.textContent =
    resources.length + " Resources";

  if (resources.length === 0) {
    const empty = document.createElement("div");

    empty.className = "empty-message";
    empty.textContent = "No resources added yet.";

    resourceList.appendChild(empty);
    return;
  }

  resources.forEach(resource => {
    const card = document.createElement("article");

    card.className = "resource-card";

    const title = document.createElement("h3");
    title.textContent = resource.name;

    const type = document.createElement("span");
    type.className = "resource-type";
    type.textContent = resource.type;

    card.appendChild(title);
    card.appendChild(type);

    const fields = [
      ["Address", resource.address],
      ["Contact", resource.contact],
      ["Phone", resource.phone],
      ["Email", resource.email],
      ["Description", resource.description],
      ["Latitude", resource.lat],
      ["Longitude", resource.lng]
    ];

    fields.forEach(([label, value]) => {
      const paragraph = document.createElement("p");

      const strong = document.createElement("strong");
      strong.textContent = label + ": ";

      paragraph.appendChild(strong);

      paragraph.appendChild(
        document.createTextNode(String(value))
      );

      card.appendChild(paragraph);
    });

    const viewButton = document.createElement("button");

    viewButton.className = "button secondary";
    viewButton.type = "button";
    viewButton.textContent = "View on Map";

    viewButton.addEventListener("click", () => {
      if (map) {
        map.setView(
          [resource.lat, resource.lng],
          15
        );

        const marker = resourceMarkerById.get(resource.id);

        if (marker) marker.openPopup();
      }
    });

    card.appendChild(viewButton);
    resourceList.appendChild(card);
  });
}

// ADD NEW RESOURCE

resourceForm.addEventListener("submit", event => {
  event.preventDefault();

  const name =
    document.getElementById("resourceName").value.trim();

  const type = resourceType.value;

  const address =
    document.getElementById("resourceArea").value.trim();

  const contact =
    document.getElementById("contactName").value.trim();

  const phone =
    document.getElementById("resourcePhone").value.trim();

  const email =
    document.getElementById("resourceEmail").value.trim();

  const lat = Number(
    document.getElementById("resourceLat").value
  );

  const lng = Number(
    document.getElementById("resourceLng").value
  );

  const description =
    document.getElementById("resourceDescription").value.trim();

  if (!validCoordinates(lat, lng)) {
    showMessage(
      resourceMessage,
      "Enter valid resource coordinates."
    );
    return;
  }

  if (!RESOURCE_TYPES.includes(type)) {
    showMessage(
      resourceMessage,
      "Please select a valid resource type."
    );
    return;
  }

  if (!resourceForm.reportValidity()) return;

  const newResource = {
    id: Date.now(),
    name,
    type,
    address,
    contact,
    phone,
    email,
    lat,
    lng,
    description
  };

  resources.push(newResource);

  renderResources();
  renderResourceMarkers();

  resourceForm.reset();

  showMessage(
    resourceMessage,
    "Resource added successfully!",
    true
  );
});

// CENTRE FORM SUBMISSION

centreForm.addEventListener("submit", event => {
  event.preventDefault();

  const lat = Number(latInput.value);
  const lng = Number(lngInput.value);

  setCentre(lat, lng);
});

// RADIUS CHANGE

radiusInput.addEventListener("input", () => {
  setRadius(radiusInput.value);
});

// RESET CENTRE

resetButton.addEventListener("click", () => {
  state = { ...DEFAULT };

  renderControls();
  renderMap();

  showMessage(
    message,
    "Default simulated centre and radius restored.",
    true
  );
});

// INITIALIZE MAP

function initMap() {
  if (!window.L) {
    mapElement.textContent =
      "Map library unavailable. Please check your internet connection.";
    return;
  }

  map = L.map("map").setView(
    [state.lat, state.lng],
    13
  );

  L.tileLayer(
    "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
    {
      attribution: "&copy; OpenStreetMap contributors"
    }
  ).addTo(map);

  centreMarker = L.marker(
    [state.lat, state.lng],
    { draggable: true }
  )
    .bindTooltip("Sample Centre (Simulated)")
    .addTo(map);

  circle = L.circle(
    [state.lat, state.lng],
    {
      radius: state.radiusKm * 1000,
      color: "#3157a4",
      weight: 2,
      fillColor: "#5d83cc",
      fillOpacity: 0.16
    }
  ).addTo(map);

  resourceMarkers = L.layerGroup().addTo(map);

  map.on("click", event => {
    setCentre(
      event.latlng.lat,
      event.latlng.lng
    );
  });

  centreMarker.on("dragend", () => {
    const point = centreMarker.getLatLng();

    setCentre(point.lat, point.lng);
  });

  renderResourceMarkers();
  renderMap();
}

// START APPLICATION

loadResourceTypes();
renderControls();
renderResources();
initMap();
