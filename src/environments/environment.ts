// Address of the backend API. The frontend calls it directly (the backend allows this with CORS).
// The Docker build replaces it with the API_URL build argument (see Dockerfile).
export const environment = {
  base_url: 'http://localhost:3000',
};
