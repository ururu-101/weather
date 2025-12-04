import { convertTime, roundTemperature, formatDate } from './helpers.js';
const contentBlock = document.querySelector('.content'),
	realTemp = contentBlock.querySelector('.weather__temperature-real'),
	feelsTemp = contentBlock.querySelector('.weather__temperature-feels'),
	speedWind = contentBlock.querySelector('.indicators__item-wind'),
	sunriseTime = contentBlock.querySelector('.indicators__item-sunrise'),
	sunsetTime = contentBlock.querySelector('.indicators__item-sunset'),
	humidity = contentBlock.querySelector('.indicators__item-humidity'),
	pressure = contentBlock.querySelector('.indicators__item-pressure'),
	visibility = contentBlock.querySelector('.indicators__item-visibility'),
	imgInContent = contentBlock.querySelector('.weather__img'),
	cityInContent = contentBlock.querySelector('.weather__city');
export let multiDayForecastContainer = document.querySelector(
	'.multiDayForecastContainer'
);
export function renderBlock(data) {
	realTemp.innerHTML = `${roundTemperature(data.main.temp)}°`;
	feelsTemp.innerHTML = `Feels like: ${roundTemperature(
		data.main.feels_like
	)}°`;
	cityInContent.innerHTML = data.name;
	speedWind.textContent = `${data.wind.speed} m/sec`;
	sunriseTime.textContent = convertTime(data.sys.sunrise);
	sunsetTime.textContent = convertTime(data.sys.sunset);
	humidity.textContent = `${data.main.humidity} %`;
	pressure.textContent = `${data.main.pressure} hPa`;
	visibility.textContent = `${data.visibility} m`;
	imgInContent.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;
}

export function showContentOrError(value) {
	const notFoundBlock = document.querySelector('.not__found');
	const contentWeatherBlock = document.querySelector('.weather__main');
	if (value === 'error') {
		notFoundBlock.style.display = 'flex';
		contentWeatherBlock.style.display = 'none';
	} else {
		notFoundBlock.style.display = 'none';
		contentWeatherBlock.style.display = 'block';
	}
}

export function renderForecastList(data) {
	try {
		const weatherData = [...data.list];
		multiDayForecastContainer.innerHTML = '';

		for (let i = 0; i < 17; i++) {
			multiDayForecastContainer.innerHTML += createWeatherCard(weatherData[i]);
		}
	} catch (e) {
		multiDayForecastContainer.innerHTML = '';
	}
}

export function createWeatherCard(data) {
	return `<li class="multiDayForecastContainer__item">
				<div class="wrapper-time">
					<div class="date">${formatDate(+`${data.dt}000`)}</div>
					<div class="time">${convertTime(data.dt)}</div>
				</div>
				<div class="wrapper-content">
					<div class="wrapper-temp">
						<div class="temp">${roundTemperature(data.main.temp)}°C</div>
						<div class="temp__feels">Feels: ${roundTemperature(
							data.main['feels_like']
						)}°C</div>
					</div>
					<img src='https://openweathermap.org/img/wn/${
						data.weather[0].icon
					}@4x.png' alt="icon-weather" class="icon-weather" />
				</div>
			</li>`;
}
