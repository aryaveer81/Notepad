import axios from "axios";

export const RATE_LIMIT_EVENT = "api-rate-limit";

const api = axios.create();

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error?.response?.status === 429 && typeof window !== "undefined") {
      window.dispatchEvent(new Event(RATE_LIMIT_EVENT));
    }

    return Promise.reject(error);
  },
);

export const isRateLimitError = (error) => error?.response?.status === 429;

export default api;
