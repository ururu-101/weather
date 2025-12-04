import { arraySelectedCountries } from '../js/main.js';
import { updateFavouriteCities } from './localStorage.js';
export const wrapperFavouritesCities = document.querySelector(
	'.locations__favourites'
);

export function findCity(itemId) {
	const city = arraySelectedCountries.find(item => item.id === itemId);
	return city.name;
}

export function deleteItem(id) {
	const index = arraySelectedCountries.findIndex(item => item.id === id);
	if (index === -1) return;

	arraySelectedCountries.splice(index, 1);
	const li = wrapperFavouritesCities.querySelector(`[data-id='${id}']`);
	if (li) li.remove();
	updateFavouriteCities(JSON.stringify(arraySelectedCountries));
}
export function renderListCity(city) {
	const li = document.createElement('li');
	li.classList.add('locations__favourites-item');
	li.dataset.id = city.id;

	li.innerHTML = `
		<span>${city.name}</span>
		<img class="delete__img" src="img/delete.svg">
	`;

	wrapperFavouritesCities.append(li);
}

export function buildCityItem(nameCity) {
	return {
		name: nameCity,
		id: crypto.randomUUID(),
	};
}
