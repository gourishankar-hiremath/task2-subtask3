

Community Asset and Youth Mapping is a web-based prototype designed to identify, map, and manage community resources.

The project helps demonstrate how educational centres, healthcare facilities, skill development centres, sports facilities, libraries, and other community resources can be mapped around a selected centre.

## Features

### 1. Centre Setup
- Select a sample centre location.
- Enter latitude and longitude.
- Adjust the centre radius between 8 km and 10 km.
- Drag the centre marker or click on the map to change its location.

### 2. Interactive Map
- Interactive map using Leaflet.js.
- OpenStreetMap integration.
- Displays the selected centre and radius.
- Displays labelled simulated community resources.

### 3. Resource Management
- Add new community resources.
- Select resource types from an extendable list.
- View resource information in readable detail cards.
- Locate resources using map markers.

### 4. Resource Information

Each resource contains:

- Resource name
- Resource type
- Address / Area
- Contact person
- Phone number
- Email address
- Latitude
- Longitude
- Description

### 5. Simulated Sample Data

The prototype includes sample resources such as:

- Sample Learning Centre
- Sample Health Centre
- Sample Skill Centre
- Sample Sports Centre
- Sample Community Library

All sample names and contact details are fictional placeholders.

## Technologies Used

- HTML5 – Website structure
- CSS3 – Styling and responsive design
- JavaScript – Application functionality
- Leaflet.js – Interactive maps
- OpenStreetMap – Map tiles

## Project Structure

```text
Community-Mapping/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## How to Run the Project

1. Clone or download the repository.
2. Open the project folder in Visual Studio Code.
3. Install the Live Server extension.
4. Open `index.html`.
5. Right-click and select Open with Live Server.
6. Explore the centre setup and resource management features.

An internet connection is required for the external Leaflet library and OpenStreetMap tiles.

## Future Improvements

- Database integration for permanent resource storage.
- User authentication and role-based access.
- Search and filter resources by type.
- Resource verification and approval.
- Secure contact information management.
- Consent-based youth registration.
- Improved map-based resource discovery.

## Important Note

This is a demonstration prototype using simulated data.

It does not contain verified organisation records, approved contacts, or confirmed real-world service coverage.

Real community information should only be added after appropriate staff approval and consent.

## Project Status

Prototype – Under Development

## Contributors

Community Asset and Youth Mapping Project Team
