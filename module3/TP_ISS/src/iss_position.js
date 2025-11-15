'use strict';

let marker = null;
let map = null;

const callApi = async function (url) {
  try {
    let reponse = await fetch(url);
    if (reponse.ok) {
      return reponse.json();
    }
  } catch (erreur) {
    console.error(`Problème réseau avec l'API : `, erreur);
  }
}

const afficherCoordonnees = async function () {
  const data = await callApi('http://api.open-notify.org/iss-now.json');
  const latitude = data['iss_position']['latitude'];
  const longitude = data['iss_position']['longitude'];
  document.getElementById('issPosition').textContent = `Latitude : ${String(latitude)}° | Longitude : ${String(longitude)}°`;

  marker.setLatLng([latitude, longitude]);
  map.flyTo([latitude, longitude]);

}

const initMap = function () {

let issIcon = L.icon({
  iconUrl: '../public/iss.png',
  iconRetinaUrl: 'my-icon@2x.png',
  iconSize: [38, 95],
  iconAnchor: [22, 94],
  popupAnchor: [-3, -76]
});

  map = L.map('map').setView([39.03385, 125.75432], 4);
  marker = L.marker([39.03385, 125.75432], { icon: issIcon}).addTo(map);
  marker.bindPopup('<b>ISS</b><br />Location in real time');

  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
  }).addTo(map);

  setInterval(afficherCoordonnees, 2_000);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initMap);
}
else {
  initMap();
}