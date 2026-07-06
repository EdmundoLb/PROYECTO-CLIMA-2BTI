
const apiKey = 'd8bf9509be9647b794ebf8958d03e1d6';

const formulario = document.getElementById('formulario');
const ciudadInput = document.getElementById('ciudad');
const paisSelect = document.getElementById('pais');
const resultadoDiv = document.getElementById('resultado');

formulario.addEventListener('submit', function(evento) {
   
    evento.preventDefault();


    const ciudad = ciudadInput.value;
    const pais = paisSelect.value;


    if (ciudad === '' || pais === '') {
        mostrarError('Por favor, completa todos los campos');
        return;
    }

    
    consultarAPI(ciudad, pais);
});


function consultarAPI(ciudad, pais) {
   
    resultadoDiv.innerHTML = crearLoader();

    
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${ciudad},${pais}&appid=${apiKey}&units=metric&lang=es`;

    
    fetch(url)
        .then(respuesta => {
            
            return respuesta.json();
        })
        .then(datos => {
           
            resultadoDiv.innerHTML = '';

           
            if (datos.cod === '404') {
                mostrarError('Ciudad no encontrada');
            } else {
                
                mostrarClima(datos);
            }
        })
        .catch(error => {
            
            mostrarError('Error al conectar con el servidor');
        });
}


function mostrarClima(datos) {
    
    const { name } = datos;                   
    const { country } = datos.sys;             
    const { temp, temp_min, temp_max } = datos.main;  
    const { description } = datos.weather[0];   

   
    const html = `
        <div class="clima-info">
            <h2>${name}, ${country}</h2>
            <p class="temperatura">${temp.toFixed(1)}°C</p>
            <p>${description}</p>
            <p>Mín: ${temp_min.toFixed(1)}°C / Máx: ${temp_max.toFixed(1)}°C</p>
        </div>
    `;

    
    resultadoDiv.innerHTML = html;
}


function mostrarError(mensaje) {
    const html = `<p class="error">${mensaje}</p>`;
    resultadoDiv.innerHTML = html;
}


function crearLoader() {
    return `
        <div class="sk-fading-circle">
            <div class="sk-circle"></div>
            <div class="sk-circle sk-circle2"></div>
            <div class="sk-circle sk-circle3"></div>
            <div class="sk-circle sk-circle4"></div>
            <div class="sk-circle sk-circle5"></div>
            <div class="sk-circle sk-circle6"></div>
            <div class="sk-circle sk-circle7"></div>
            <div class="sk-circle sk-circle8"></div>
            <div class="sk-circle sk-circle9"></div>
            <div class="sk-circle sk-circle10"></div>
            <div class="sk-circle sk-circle11"></div>
            <div class="sk-circle sk-circle12"></div>
        </div>
    `;
}