import { sendRequest, getWeatherByDays } from '../modules/api.js';
import {
	showLastSelectedCityWeather,
	getCitiesFromLocalStorage,
	updateFavouriteCities,
} from '../modules/localStorage.js';
import { checkForMatches, scrollContent } from '../modules/helpers.js';
import {
	buildCityItem,
	renderListCity,
	findCity,
	deleteItem,
} from '../modules/favorites.js';
import { multiDayForecastContainer } from '../modules/ui.js';

export const form = document.querySelector('.form'),
	contentBlock = document.querySelector('.content'),
	cityInContent = contentBlock.querySelector('.weather__city'),
	btnFavourite = contentBlock.querySelector('.weather__favorite-btn'),
	wrapperFavouritesCities = document.querySelector('.locations__favourites'),
	arraySelectedCountries = getCitiesFromLocalStorage() || [];

updateUI();
form.addEventListener('submit', handleFormSubmit);
btnFavourite.addEventListener('click', handleAddFavourite);
multiDayForecastContainer.addEventListener('wheel', scrollContent);
wrapperFavouritesCities.addEventListener('click', processFavouriteItem);

function handleFormSubmit(e) {
	e.preventDefault();
	const input = form.querySelector('.form__input');
	const cityName = input.value;

	if (cityName.trim().length > 0) {
		sendRequest(cityName);
		getWeatherByDays(cityName);
	} else {
		alert('Введите название города');
	}

	form.reset();
}

function handleAddFavourite() {
	const cityName = cityInContent.textContent;

	if (!cityName.trim()) return;

	if (checkForMatches('name', cityName)) {
		alert('Данный город уже добавлен в избранное');
		return;
	}

	const cityObj = buildCityItem(cityName);
	arraySelectedCountries.push(cityObj);

	updateFavouriteCities(JSON.stringify(arraySelectedCountries));
	renderListCity(cityObj);
}

function processFavouriteItem(e) {
	const iconForDelete = e.target.classList.contains('delete__img');
	const itemId = e.target
		.closest('li.locations__favourites-item')
		.getAttribute('data-id');

	if (iconForDelete) {
		deleteItem(itemId);
		return;
	}
	sendRequest(findCity(itemId));
	getWeatherByDays(findCity(itemId));
}

function updateUI() {
	if (arraySelectedCountries.length > 0) {
		showLastSelectedCityWeather();
	}
	arraySelectedCountries.forEach(item => renderListCity(item));
}
