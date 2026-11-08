import axios from "axios"; // Frontend HTTP client.

const api = axios.create({
	baseURL: import.meta.env.VITE_API_URL,
	withCredentials: true,
});

let accessToken: string | null = null;

export const setApiToken = (token: string | null) => {
	accessToken = token;
};
api.interceptors.request.use((config) => {
	if (accessToken && !config.headers.Authorization) {
		config.headers.Authorization = `Bearer ${accessToken}`;
	}
	return config;
});

export default api;
