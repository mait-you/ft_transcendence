import axios from "axios";

const api = axios.create({
	baseURL: import.meta.env.VITE_API_URL,
	withCredentials: true,
});

let accessToken: string | null = null;

let refreshPromise: Promise<string> | null = null;

export const setApiToken = (token: string | null) => {
	accessToken = token;
};

api.interceptors.request.use((config) => {
	if (accessToken && !config.headers.Authorization) {
		config.headers.Authorization = `Bearer ${accessToken}`;
	}
	return config;
});

api.interceptors.response.use(
	(response) => {
		return response;
	},
	async (error) => {
		const originalRequest = error.config;

		if (
			error.response?.status === 401 &&
			!originalRequest?._retry &&
			!originalRequest?.url?.includes("/api/auth/refresh")
		) {
			originalRequest._retry = true;

			try {
				if (!refreshPromise) {
					refreshPromise = axios
						.post<{ accessToken: string }>(
							`${import.meta.env.VITE_API_URL}/api/auth/refresh`,
							{},
							{ withCredentials: true },
						)
						.then((response) => response.data.accessToken)
						.finally(() => {
							refreshPromise = null;
						});
				}

				const newAccessToken = await refreshPromise;
				setApiToken(newAccessToken);

				originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
				return api(originalRequest);
			} catch (refreshError) {
				setApiToken(null);
				return Promise.reject(refreshError);
			}
		}

		return Promise.reject(error);
	},
);

export default api;
