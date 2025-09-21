maptilersdk.config.apiKey = API_TOKEN;

const map = new maptilersdk.Map({
  container: "map", // id of HTML container element
  style: maptilersdk.MapStyle.STREETS,
  center: location_coordinates, // starting position [lng, lat]
  zoom: 15,
});

console.log("MapTiler API Token:", API_TOKEN);

// Geocoding control (global provided by CDN)
// const gc = new maplibreglMaptilerGeocoder.GeocodingControl({ apiKey: API_TOKEN });
console.log(location_coordinates);
const el = document.createElement('div');
el.id = 'marker';

const marker = new maptilersdk.Marker({element: el})
  .setLngLat(location_coordinates)
  .addTo(map)
  .setPopup(
    new maptilersdk.Popup({ offset: 25 })
      .setHTML(`<h4>${location_title}</h4><p>Exact Location Provided at booking</p>`)
      .setMaxWidth("300px")
  );
