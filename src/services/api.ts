import axios from 'axios'

const api = axios.create({
    baseURL: 'http://192.168.15.13:3333'
    /*
    baseURL: 'http://10.0.10.182:3333'
    */
})

export { api };
