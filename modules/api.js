import {
	showContentOrError,
	renderBlock,
	renderForecastList,
} from '../modules/ui.js';
import { setCityToLocalStorageSelected } from './localStorage.js';
const apikey = 'f660a2fb1e4bad108d6160b7f58c555f';

export function sendRequest(text) {
	const url = `https://api.openweathermap.org/data/2.5/weather?q=${text}&appid=${apikey}&units=metric`;
	fetch(url)
		.then(res => {
			if (res.status === 404) {
				throw Error('NOT FOUND');
			} else {
				showContentOrError();
				return res.json();
			}
		})
		.then(data => {
			renderBlock(data);
			setCityToLocalStorageSelected(data.name);
		})
		.catch(() => showContentOrError('error'));
}

export function getWeatherByDays(text) {
	const url = `https://api.openweathermap.org/data/2.5/forecast?q=${text}&appid=${apikey}&units=metric`;
	fetch(url)
		.then(res => res.json())
		.then(data => {
			renderForecastList(data);
			setCityToLocalStorageSelected(data.city.name);
		});
}
