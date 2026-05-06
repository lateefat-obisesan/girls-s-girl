'use strict';

mapboxgl.accessToken = 'pk.eyJ1IjoiZ3VybGlua2F1ciIsImEiOiJjbHExYjM4cHUwNzE3MnBud25qNDlmc2VjIn0.Jeu9BD0h1vILAwXce8dQqw';

const map = new mapboxgl.Map({
    container: 'map',
    style: 'mapbox://styles/mapbox/standard', 
    zoom: 15, 
    center: [0, 0], 
});

map.addControl(new mapboxgl.NavigationControl());

const marker = new mapboxgl.Marker({ color: '#ff6fb7' });

function getLocation(position) {
    const longitude = position.coords.longitude;
    const latitude = position.coords.latitude;

    map.setCenter([longitude, latitude]);

    marker
        .setLngLat([longitude, latitude])
        .addTo(map);
}

function errorHandler() {
    console.log("Unable to retrieve location.");
}

const trackBtn = document.getElementById('track-btn');

trackBtn.addEventListener('click', () => {
    if ('geolocation' in navigator) {
        navigator.geolocation.getCurrentPosition(getLocation, errorHandler);
    } else {
        alert("Geolocation is not supported by your browser.");
    }
});

