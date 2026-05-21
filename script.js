document.getElementById('search').addEventListener('click', searchWeather);

async function searchWeather() {
    const city = document.getElementById('city').value.trim();
    const result = document.getElementById('result');

    if(city === '') {
        result.innerHTML = 'Preencha o campo acima';
        return;
    }

    const apiKey = "af684ddd3461da9a787d5d8c46319be7";
    const formattedCity = encodeURIComponent(city);
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${formattedCity}&appid=${apiKey}&units=metric&lang=pt_br`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if(data.cod != 200) {
            result.innerHTML = `Cidade não encontrada (${data.message})`;
            return;
        }

        const name = data.name;
        const temp = data.main.temp.toFixed(1);
        const description = data.weather[0].description;
        const icon = data.weather[0].icon;

        result.innerHTML = `<h2>${name}</h2> <img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="Ícone do tempo">
                            <p>Temperatura: <strong>${temp} °C</strong></p>
                            <p>Condição: <strong> ${description}</strong></p>`;
    } catch (error) {
        result.innerHTML = 'Erro ao buscar os dados do tempo.';
        console.error(error);
    }
}