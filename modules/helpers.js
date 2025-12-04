import { arraySelectedCountries } from '../js/main.js';

export function convertTime(data) {
	const date = new Date(+`${data}000`);
	let hours = date.getHours();
	let minutes = date.getMinutes();

	hours < 10 ? (hours = `0${hours}`) : (hours = hours);
	minutes < 10 ? (minutes = `0${minutes}`) : (minutes = minutes);

	return `${hours}:${minutes}`;
}

export function checkForMatches(property, value) {
	const isUniqueValue = arraySelectedCountries.find(
		item => item[property] === value
	);

	if (isUniqueValue) {
		return true;
	}
}

export function roundTemperature(temp) {
	return Math.round(temp);
}

export function formatDate(timestamp) {
	const date = new Date(timestamp);
	return new Intl.DateTimeFormat('ru-RU').format(date);
}

export function scrollContent(e) {
	e.preventDefault();
	this.scrollBy({
		left: e.deltaY,
		behavior: 'smooth',
	});
}
