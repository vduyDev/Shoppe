import axios, {AxiosInstance} from "axios";
import {getAccessToken, saveAccessToken} from "./auth.ts";

class Http {
    instance: AxiosInstance;
    private accessToken: string;

    constructor() {
        this.accessToken = getAccessToken();
        this.instance = axios.create({
            baseURL: 'https://dummyjson.com',
        });
        this.instance.interceptors.request.use(request => {
                if (this.accessToken && request.headers) {
                    request.headers.Authorization = `Bearer ${this.accessToken}`;
                }
                return request;
            },
            error => Promise.reject(error)
        )
        this.instance.interceptors.response.use(response => {
            const {url} = response.config;
            if (url == "/auth/login" || url == "/auth/register") {
                this.accessToken = response.data.token;
                saveAccessToken(this.accessToken);
            }
            return response;
        })
    }

}

export const http = new Http().instance;
