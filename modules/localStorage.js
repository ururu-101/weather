import { sendRequest, getWeatherByDays } from './api.js';

export function showLastSelectedCityWeather() {
	const selectedCity = localStorage.getItem('selectedCity');
	sendRequest(selectedCity);
	getWeatherByDays(selectedCity);
}
export function setCityToLocalStorageSelected(cityName) {
	localStorage.setItem('selectedCity', cityName);
}

export function getCitiesFromLocalStorage() {
	const citiesList = JSON.parse(localStorage.getItem('cities'));

	return citiesList;
}

export function updateFavouriteCities(array) {
	localStorage.setItem('cities', array);
}
