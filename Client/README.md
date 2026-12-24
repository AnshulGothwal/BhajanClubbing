# Bhajan Club Client

## Run locally

From the `Client` folder:

```sh
npm install
npm run dev
```

The client uses the deployed Express API at `https://bhajanclub-backend.onrender.com/api`
by default. Set `VITE_API_BASE_URL` in a `.env` file to override the API base URL
(for example, to use a locally running backend during development).

## API integration

The Axios client in `src/services/api.js` matches the existing server routes:

- Public reads: `GET /events`, `GET /venues`, and `GET /foods`
- Account: `POST /auth/register` and `POST /auth/login`
- Protected booking and order operations: `POST /bookings`, `GET /bookings/my-bookings`,
  `POST /orders`, and `GET /orders/my-orders`
- Protected venue bookings: `POST /venue-bookings` and `GET /venue-bookings/my-bookings`

Login returns a bearer JWT; the client sends it in the `Authorization` header and keeps
it in `sessionStorage` for the current browser tab. The server currently has no
HttpOnly-cookie authentication endpoint, so stronger protection from script access
would require a backend authentication change.
