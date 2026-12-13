// File origin: VS1LAB A2
// Überarbeitet für VS1Lab Aufgabe 3.2.2 & 3.2.3:
// - Koordinaten aus Formularfeldern wiederverwenden statt bei jedem Laden neu abzufragen
// - GeoTags aus dem data-tags-Attribut der Karte parsen und per updateMarkers einzeichnen

/* eslint-disable no-unused-vars */

console.log("The geoTagging script is going to start...");

// Fallback / Mock für die Geolocation-API (liefert feste Testkoordinaten, falls navigator.geolocation nicht genutzt wird)
var GEOLOCATION_API = {
    getCurrentPosition: function(onsuccess) {
        onsuccess({
            "coords": {
                "latitude": 49.013790,
                "longitude": 8.390071,
                "altitude": null,
                "accuracy": 39,
                "altitudeAccuracy": null,
                "heading": null,
                "speed": null
            },
            "timestamp": 1775140116396
        });
    }
};

// Echte Browser-Geolocation aktivieren, falls gewünscht:
// GEOLOCATION_API = navigator.geolocation;

/**
 * Ermittelt die aktuelle Position (nur falls noch nicht im Formular vorhanden),
 * initialisiert die Karte und zeichnet die Marker aus data-tags ein.
 */
function updateLocation() {
    // Sichtbare Koordinatenfelder im Tagging-Formular
    const latInput = document.getElementById("latitudeinput");
    const lngInput = document.getElementById("longitudeinput");

    // Versteckte Koordinatenfelder im Discovery-Formular
    const hiddenLat = document.getElementById("hiddenLatitude");
    const hiddenLng = document.getElementById("hiddenLongitude");

    // Karten-Container auslesen und JSON-String aus data-tags in ein Array umwandeln. Enthält die GeoTag-Objekte, die auf der Karte angezeigt werden sollen.
    // JSON = JavaScript Object Notation, ein Standardformat zum Austausch von Daten, das leicht von Menschen gelesen und geschrieben werden kann und von Maschinen einfach geparst und generiert werden kann.
    const mapElement = document.getElementById("map");
    const tags = mapElement && mapElement.dataset.tags
        ? JSON.parse(mapElement.dataset.tags) // parse damit Text in ein JavaScript-Objekt umgewandelt wird, für MapManager nötig
        : []; // Falls keine Tags vorhanden sind, ein leeres Array verwenden

    // Hilfsfunktion: Platzhalterbild/-caption entfernen, Karte initialisieren und Marker setzen
    const setupMap = (lat, lng) => {
        const mapView = document.getElementById("mapView"); // Platzhalterbild entfernen
        if (mapView) { // Wenn ein Platzhalterbild vorhanden ist, entfernen wir es
            const mapCaption = mapView.nextElementSibling;
            mapView.remove();
            if (mapCaption) {
                mapCaption.remove();
            }
        }

        const mapManager = new MapManager();
        mapManager.initMap(lat, lng);
        // Übergibt eigene Position + Array der GeoTag-Objekte an die Karte
        mapManager.updateMarkers(lat, lng, tags);
    };

    // Aufgabe 3.2.2b: Wenn schon Koordinaten eingetragen sind, diese direkt verwenden
    if (latInput && lngInput && latInput.value.trim() !== "" && lngInput.value.trim() !== "") {
        const lat = parseFloat(latInput.value); 
        const lng = parseFloat(lngInput.value); 

        // Versteckte Discovery-Koordinaten ebenfalls synchron halten, damit Tagging und Discovery-Formular die gleichen Koordinaten verwenden
        if (hiddenLat) hiddenLat.value = lat; 
        if (hiddenLng) hiddenLng.value = lng; 

        setupMap(lat, lng); 
        return;
    }

    // Nur wenn noch keine Koordinaten vorliegen, LocationHelper.findLocation aufrufen
    LocationHelper.findLocation((locationHelper) => {
        if (latInput) latInput.value = locationHelper.latitude;
        if (lngInput) lngInput.value = locationHelper.longitude;

        if (hiddenLat) hiddenLat.value = locationHelper.latitude;
        if (hiddenLng) hiddenLng.value = locationHelper.longitude;

        setupMap(locationHelper.latitude, locationHelper.longitude);
    });
}

// Startet updateLocation, sobald das HTML-Dokument vollständig geladen ist
document.addEventListener("DOMContentLoaded", updateLocation);