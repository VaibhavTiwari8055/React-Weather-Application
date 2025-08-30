import { UrlConstant } from "../../constants/UrlConstant"
import { get } from "../ApiService"



export const getWeatherData = async (city) =>{
    const apiKey = 'acebd3ca57737279ee54a0cecd038280'
   try {
    const data = await get(UrlConstant.FETCH_WEATHER(city, apiKey))
    return data
   } catch (error) {
    console.log('error',error)
   }

}