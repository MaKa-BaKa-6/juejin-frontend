import axios from "axios";
import type {
  InternalAxiosRequestConfig,
  AxiosResponse,
} from "axios";

export interface ApiResponse<T = any> {
  code: number;
  data: T;
  message: string;
}

const request = axios.create({
  baseURL: "http://127.0.0.1:8000/api",
  timeout: 10000,
});

request.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem("access_token");
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (err) => Promise.reject(err),
);

request.interceptors.response.use(
  (response: AxiosResponse) => {
    if (response.data.code !== 200) {
      return Promise.reject(new Error(response.data.message || "Error"));
    }
    return response.data.data as any;
  },
  (err) => Promise.reject(err),
);

export default request;
