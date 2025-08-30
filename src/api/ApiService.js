import axios from "axios";

const { BASE_URL } = require("../constants/UrlConstant")



const api = axios.create({
    baseURL: BASE_URL,
    timeout: 10000
})


api.interceptors.request.use(
    (config) => {
        const apiKey = 'acebd3ca57737279ee54a0cecd038280'
        config.params = {
            // ...api.config.params,
            // appid: apiKey
        }
            return config
    },
    (error) => {
        return Promise.reject(error);
    }
)


api.interceptors.request.use(
    (response) => {
      return response
    },
    (error) => {
        return Promise.reject(error);
    }
)


const get = async (url) => {
    try {
        const response = await api.get(url)
        console.log('response.data',response.data)
        return response.data
    } catch (error) {
        console.log('error',error)
        throw error;
    }
}


export {get};