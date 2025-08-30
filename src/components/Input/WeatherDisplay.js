import moment from 'moment'
import React from 'react'

const WeatherDisplay = ({data}) => {
    const today = moment()

    const formattedDate = today.format('dddd DD MMMM, YYYY')

    const {name, weather,main,wind} = data


    return (
        <div>
            <div className="flex ">
                <div className="flex flex-col bg-white rounded p-4 w-full ">
                    <div className="font-bold text-xl">{name}</div>
                    <div className="text-sm text-gray-500">{formattedDate}</div>
                    <div className="mt-6 text-6xl self-center inline-flex items-center justify-center rounded-lg text-indigo-400 h-24 w-24">
                        <svg className="w-32 h-32" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"></path></svg>
                    </div>
                    <div className="flex flex-row items-center justify-center mt-6">
                        <div className="font-medium text-6xl">{main?.temp}°C</div>
                        <div className="flex flex-col items-center ml-6">
                            <div>{ weather &&  weather[0]?.main || ''}</div>
                            <div className="mt-1">
                                <span className="text-sm"></span>
                                <span className="text-sm font-light text-gray-500">{main?.feels_like}°C</span>
                            </div>
                            <div>
                                <span className="text-sm"></span>
                                <span className="text-sm font-light text-gray-500">{main?.temp_min}°C</span>
                            </div>
                            
                        </div>
                    </div>
                    <div className="flex flex-row justify-between mt-6">
                        <div className="flex flex-col items-center">
                            <div className="font-medium text-sm">Wind</div>
                            <div className="text-sm text-gray-500">{wind?.speed} k/h</div>
                        </div>
                        <div className="flex flex-col items-center">
                            <div className="font-medium text-sm">Humidity</div>
                            <div className="text-sm text-gray-500">{main?.humidity}%</div>
                        </div>
                        <div className="flex flex-col items-center">
                            <div className="font-medium text-sm">Visibility</div>
                            <div className="text-sm text-gray-500">{main?.humidity}km</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default WeatherDisplay
