// File origin: VS1LAB A3

/**
 * This script defines the main router of the GeoTag server.
 * It's a template for exercise VS1lab/Aufgabe3
 * Complete all TODOs in the code documentation.
 */

//was genau macht routes? 
//
/**
 * Define module dependencies.
 */

const express = require('express');
const router = express.Router();

/**
 * The module "geotag" exports a class GeoTagStore. 
 * It represents geotags.
 * 
 * TODO: implement the module in the file "../models/geotag.js" 
 * DONE ! --> Konstruktor zum erstellen eines Geotags 
 * 
 */
// eslint-disable-next-line no-unused-vars
const GeoTag = require('../models/geotag'); // require holt sich die datei von geotag -> speichert in Konstante 
const GeoTagExamples = require('../models/geotag-examples'); // require holt sich die datei von geotag-examples -> speichert in Konstante
/**
 * The module "geotag-store" exports a class GeoTagStore. 
 * It provides an in-memory store for geotag objects.
 * 
 * TODO: implement the module in the file "../models/geotag-store.js" 
 * DONE --> die vier Funktionen zum Suchen, hinzufügen löschen usw. 
 */
// eslint-disable-next-line no-unused-vars
const GeoTagStore = require('../models/geotag-store');
const store = new GeoTagStore(); //erzeugt 
GeoTagExamples.populateStore(store); //füllt den store mit den Beispielen aus geotag-examples.js
/**
 * Route '/' for HTTP 'GET' requests.
 * (https://expressjs.com/en/4x/api/application/#appget)
 *
 * Requests cary no parameters
 *
 * As response, the ejs-template is rendered without geotag objects.
 */


// TODO: extend the following route example if necessary
router.get('/', (req, res) => {
  res.render('index', { 
    taglist: []
    latitude: '',
    longitude: ''

  }) //Damit index.ejs beim erstenAufruf nicht anstürzt wenn latiude und longitude noch nicht gesetzt sind (undefined) --> leere Strings übergeben
  
  /**
 * Route '/tagging' for HTTP 'POST' requests.
 * (https://expressjs.com/en/4x/api/application/#apppost)
 *
 * Requests cary the fields of the tagging form in the body.
 * (https://expressjs.com/en/4x/api/request/#reqbody)
 *
 * Based on the form data, a new geotag is created and stored.
 *
 * As response, the ejs-template is rendered with geotag objects.
 * All result objects are located in the proximity of the new geotag.
 * To this end, "GeoTagStore" provides a method to search geotags 
 * by radius around a given location.
 */

// TODO:
// 
router.post('/tagging', (req,res) => {
const {latitude, longitude, name, hashtag } =req.body; //
  const geoTag = new GeoTag(latitude, longitude, name, hashtag); // neues Geotag Objekt mit den Werten aus dem Formular erstellen
  store.addGeoTag(geoTag); //in store speichern

  const nearbyTags = store.getNearbyGeoTags({latitude, longitude}, 10); //alle Geotags in der Nähe des neuen Geotags suchen Umkreis 10km
  res.render('index', { 
    taglist: nearbyTags, //alle Geotags in der Nähe an index.ejs übergeben
    latitude: latitude, //latitude und longitude an index.ejs übergeben damit Karte auf den neuen Geotag zentriert wird
    longitude: longitude
  });

});

/**
 * Route '/discovery' for HTTP 'POST' requests.
 * (https://expressjs.com/en/4x/api/application/#apppost)
 *
 * Requests cary the fields of the discovery form in the body.
 * This includes coordinates and an optional search term.
 * (https://expressjs.com/en/4x/api/request/#reqbody)
 *
 * As response, the ejs-template is rendered with geotag objects.
 * All result objects are located in the proximity of the given coordinates.
 * If a search term is given, the results are further filtered to contain 
 * the term as a part of their names or hashtags. 
 * To this end, "GeoTagStore" provides methods to search geotags 
 * by radius and keyword.
 */

// TODO: ... your code here ...
if (searchterm) {
const filteredTags = store.searchNearbyGeoTags({ latitude, longitude }, 10, searchterm);
  res.render('index', { 
    taglist: filteredTags,
    latitude: latitude,
    longitude: longitude
  });
} else {
  const nearbyTags = store.getNearbyGeoTags({latitude, longitude}, 10);
  res.render('index', { 
    taglist: nearbyTags,
    latitude: latitude,
    longitude: longitude
  });
}
module.exports = router;