// File origin: VS1LAB A2

/* eslint-disable no-unused-vars */

// This script is executed when the browser loads index.html.

// "console.log" writes to the browser's console. 
// The console window must be opened explicitly in the browser.
// Try to find this output in the browser...
console.log("The geoTagging script is going to start...");

// Here the API used for geolocations is selected
// The following declaration is a 'mockup' that always works and returns a fixed position.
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

// This is the real API.
// If there are problems with it, comment out the line.
//GEOLOCATION_API = navigator.geolocation;

/**
  * A class to help using the HTML5 Geolocation API.
  */

/**
 * TODO: 'updateLocation'
 * A function to retrieve the current location and update the page.
 * It is called once the page has been fully loaded.
 */
// ... your code here ...

function updateLocation() {
    const latInput = document.getElementById("latitudeinput");
    const lngInput = document.getElementById("longitudeinput");
    const hiddenLat = document.getElementById("hiddenLatitude");
    const hiddenLng = document.getElementById("hiddenLongitude");

    const mapElement = document.getElementById("map");
    const tags = mapElement && mapElement.dataset.tags
        ? JSON.parse(mapElement.dataset.tags)
        : [];

    const setupMap = (lat, lng) => {
        const mapView = document.getElementById("mapView");
        if (mapView) {
            const mapCaption = mapView.nextElementSibling;
            mapView.remove();
            if (mapCaption) {
                mapCaption.remove();
            }
        }

        const mapManager = new MapManager();
        mapManager.initMap(lat, lng);
        mapManager.updateMarkers(lat, lng, tags);
    };

    // Nur suchen, wenn noch keine Koordinaten eingetragen sind
    if (latInput && lngInput && latInput.value !== "" && lngInput.value !== "") {
        setupMap(parseFloat(latInput.value), parseFloat(lngInput.value));
        return;
    }

    LocationHelper.findLocation((locationHelper) => {
        document.getElementById("latitudeinput").value = locationHelper.latitude;
        document.getElementById("longitudeinput").value = locationHelper.longitude;

        document.getElementById("hiddenLatitude").value = locationHelper.latitude;
        document.getElementById("hiddenLongitude").value = locationHelper.longitude;

        setupMap(locationHelper.latitude, locationHelper.longitude);
    });
}