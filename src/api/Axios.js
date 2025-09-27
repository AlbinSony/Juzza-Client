import axios from 'axios';
import { BaseUrl } from "../utils/TheEndPoints";

const BASE_URL = BaseUrl;

export default axios.create({
    baseURL: BASE_URL,
    withCredentials: true
});

export const axiosPrivate = axios.create({
    baseURL: BASE_URL,
    withCredentials: true
});


