const ciudadInput = document.getElementById('ciudadInput');
const buscarBtn = document.getElementById('buscarBtn');
const detectarBtn = document.getElementById('detectarBtn');
const weatherResult = document.getElementById('weatherResult');


const API_KEY = '44630f97bea444a89ef230354261303'; 

function mostrarClima(data) {
    if (data && data.current) {
        weatherResult.innerHTML = `
            <div class="card shadow-sm border-1 rounded border-primary">
                <div class="card-body text-center">
                    <h3 class="card-title">${data.location.name}, ${data.location.country}</h3>
                    <p class="display-4">${Math.round(data.current.temp_c)}°C</p>
                    <p class="text-muted text-capitalize">${data.current.condition.text}</p>
                    <img src="${data.current.condition.icon}" alt="icono clima">
                    <p>Humedad: ${data.current.humidity}%</p>
                </div>
            </div>
        `;
    } else {
        weatherResult.innerHTML = `<div class="alert alert-danger">No pudimos obtener la información.</div>`;
    }
}

async function consultarAPI(url) {
    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.error) {
            throw new Error(data.error.message);
        }

        mostrarClima(data);
    } catch (error) {
        weatherResult.innerHTML = `<div class="alert alert-danger">${error.message}</div>`;
    }
}


buscarBtn.addEventListener('click', () => {
    const ciudad = ciudadInput.value.trim();
    if (ciudad) {
        const url = `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${ciudad}&lang=es`;
        consultarAPI(url);
        

        ciudadInput.value = '';
        ciudadInput.focus();
    } else {
        weatherResult.innerHTML = `<div class="alert alert-warning">Por favor ingresa el nombre de una ciudad.</div>`;
    }
});

detectarBtn.addEventListener('click', () => {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const { latitude, longitude } = position.coords;
                const url = `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${latitude},${longitude}&lang=es`;
                consultarAPI(url);
            },
            () => {
                weatherResult.innerHTML = `<div class="alert alert-warning">No pudimos acceder a tu ubicación.</div>`;
            }
        );
    } else {
        alert("Tu navegador no soporta geolocalización.");
    }
});