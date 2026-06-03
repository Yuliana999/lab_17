// міста для кожної країни
var cities = {
    ger: ['Berlin', 'Munich', 'Hamburg', 'Frankfurt'],
    usa: ['New-York', 'Washington', 'Boston', 'Chikago'],
    ukr: ['Kyiv', 'Lviv', 'Kharkiv', 'Odesa']
};

var countrySelect = document.getElementById('country');
var citiesSelect = document.getElementById('cities');
var result = document.getElementById('result');

// функція яка заповнює список міст
function fillCities() {
    var selectedCountry = countrySelect.value;

    // очищаємо старі міста
    citiesSelect.innerHTML = '';

    // додаємо нові міста в залежності від країни
    for (var i = 0; i < cities[selectedCountry].length; i++) {
        var option = document.createElement('option');
        option.value = cities[selectedCountry][i];
        option.textContent = cities[selectedCountry][i];
        citiesSelect.appendChild(option);
    }

    showResult();
}

// виводимо результат внизу
function showResult() {
    var country = countrySelect.options[countrySelect.selectedIndex].text;
    var city = citiesSelect.value;
    result.textContent = country + ',' + city;
}

// обробники подій
countrySelect.addEventListener('change', fillCities);
citiesSelect.addEventListener('change', showResult);

// запускаємо при завантаженні сторінки
fillCities();
