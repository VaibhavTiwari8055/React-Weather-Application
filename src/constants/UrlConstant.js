export const BASE_URL = 'https://api.openweathermap.org'

export const UrlConstant = {
    FETCH_WEATHER: (city, appId) => `${BASE_URL}/data/2.5/weather?q=${city}&appid=${appId}&units=metric`
}