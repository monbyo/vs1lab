// File origin: VS1LAB A3

/**
 * This script is a template for exercise VS1lab/Aufgabe3
 * Complete all TODOs in the code documentation.
 */

/**
 * A class for in-memory-storage of geotags
 * 
 * Use an array to store a multiset of geotags.
 * - The array must not be accessible from outside the store.
 * 
 * Provide a method 'addGeoTag' to add a geotag to the store.
 * 
 * Provide a method 'removeGeoTag' to delete geo-tags from the store by name.
 * 
 * Provide a method 'getNearbyGeoTags' that returns all geotags in the proximity of a location.
 * - The location is given as a parameter.
 * - The proximity is computed by means of a radius around the location.
 * 
 * Provide a method 'searchNearbyGeoTags' that returns all geotags in the proximity of a location that match a keyword.
 * - The proximity constrained is the same as for 'getNearbyGeoTags'.
 * - Keyword matching should include partial matches from name or hashtag fields. 
 */

class InMemoryGeoTagStore{
    #geotags = []; //leerer Array um Geotags zu speichern, #privat  

    

    //kein function Schlüsselwort innerhalb Klasse nötig
     addGeoTag(geotag){
        this.#geotags.push(geotag) // neuer Geotag an den Array gehängt (keyword push)
    }

    //Geotag entfernen anhand Name 
     removeGeoTag(name){
        // findIndex sucht nach einem gültigen Index --> wenn nicht gefunden dann -1 zurückgegeben
        const geotagsIndex=this.#geotags.findIndex((tag) => tag.name === name); 
        if (geotagsIndex!==-1){ //wenn Index ein gültiger Index ist (also nicht -1 entspricht) 
            this.#geotags.splice(geotagsIndex,1)//an dem Index ein Element entfernen (index, Anzahl Elemente)
        }
    } 

    //gibt alle Geotags in der Nähe eines Standorts aus 
     getNearbyGeoTags(location, radius){ //radius = Umkreis in km 

        //werte von eingabe location --> umwandeln in Zahlen 
        const lat1 = Number(location.latitude); 
        const long1 = Number(location.longitude);  
        
        //number stellt sicher, dass es Zahl ist??
       const maxDistance = Number(radius); 

    
    
        //Array filtern nach Geotags, die <=Radius sind (innerhalb Umkreis)
        const tagsProximity = this.#geotags.filter((tag)=> { 
                const lat2 = Number(tag.latitude); //Breitengrad des einzelnen Geotag im Array 
                const long2 = Number(tag.longitude); 
           
               const distance  = this.#distanceBetwGeotag(lat1,long1,lat2,long2);

               return distance<= maxDistance; //gibt nur alle Werte im Array aus, die innerhalb des Radius sind 

        
        }); 

         return tagsProximity; //gibt den gefilterten Array zurück 
    
        
    }

    // gibt alle Geotags zurück, 
    //  die in der Nähe einer Location liegen und mit Schlüsselwort übereinstimmt (auch Teil davon)
     searchNearbyGeoTags(location, radius, keyword){
        const nearbyGeotags = this.getNearbyGeoTags(location, radius); //ruft Methode auf um geotag in Nähe zu finden 

        if (!keyword) {
            return nearbyGeotags; //wenn kein keyword angegeben, dann alle Geotags in der Nähe zurückgeben
        }

        const keywordNew = keyword.toLowerCase(); //setzt alles lowercase zum vergleich

       const filteredGeotags = nearbyGeotags.filter((tag)=>{
        const nameMatch = (tag.name).toLowerCase().includes(keywordNew); //includes prüft ob teilstring in keyword enthalten ist 
        const hashMatch = (tag.hashtag).toLowerCase().includes(keywordNew); 

        //Fälle wenn keyword leer? (tag.name ?? '') ?

        return nameMatch || hashMatch; //Filterung nach name und hashtag --> nur die werte die true haben bleiben in Array 

     });
        return filteredGeotags;
        }
   

    //Hilfsmethode: berechnet die Entfernung zwischer zwei Geotags 
    #distanceBetwGeotag(lat1,long1,lat2,long2){
        const disLat = (lat1-lat2) * 111; //ungefähre Anzahl an km pro Breitengrad
        const disLong = (long1-long2) * 73; //Anzahl km pro Längengrad (Abstand)

        return Math.sqrt(disLat*disLat + disLong*disLong); //damit Vergleich mit Radius möglich ist 
    }
    
}

module.exports = InMemoryGeoTagStore
