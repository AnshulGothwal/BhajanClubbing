# BhajanClub

BhajanClub is a modern devotional event platform where users can discover spiritual gatherings, explore venues, select food options, and book memorable bhajan experiences.

**Live Project:** [Visit BhajanClub](https://bhajanclubbing-git-main-anshulgothwal123-6760s-projects.vercel.app/)

![BhajanClub Preview](./public/screenshot.png)

## Features

- Discover and explore upcoming devotional events
- Browse and view detailed venue information
- Select food options for events
- Secure user registration and login
- Book events and venues
- View personal booking and order details
- Responsive, modern interface for desktop and mobile

## Tech Stack

- React
- Vite
- React Router
- Tailwind CSS
- Axios
- Lucide React

## Getting Started

Clone the repository and start the client from the `Client` directory:

```sh
npm install
npm run dev
```

Create a `.env` file if you need to use a custom API URL:

```env
VITE_API_BASE_URL=https://bhajanclub-backend.onrender.com/api
```

## API Integration

The Axios client in `src/services/api.js` connects the application with the BhajanClub API:

- Public reads: `GET /events`, `GET /venues`, and `GET /foods`
- Account: `POST /auth/register` and `POST /auth/login`
- Protected bookings: `POST /bookings`, `GET /bookings/my-bookings`
- Protected orders: `POST /orders`, `GET /orders/my-orders`
- Protected venue bookings: `POST /venue-bookings`, `GET /venue-bookings/my-bookings`

After login, the client sends the bearer JWT in the `Authorization` header and stores it in `sessionStorage` for the active browser tab.

## Author

**Anshul Gothwal**

- [LinkedIn](https://www.linkedin.com/in/anshul-gothwal-49609a269/)
- [Portfolio](https://anshul-portfolio-steel.vercel.app/)
- [Instagram](https://www.instagram.com/anshulgothwal_1206/)
