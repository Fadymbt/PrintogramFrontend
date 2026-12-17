// The backend is always reached through the same origin:
// - `ng serve` forwards /api and /uploads to the backend (see proxy.conf.json)
// - in Docker, nginx does the same (see nginx.conf)
export const environment = {
  base_url: '/api',
};
