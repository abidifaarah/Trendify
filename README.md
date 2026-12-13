# Trendify

Trendify is a full-stack e-commerce web application with online payment. Customers can browse products, manage their account and cart, and pay securely with Stripe. The project is split into a Node.js / Express REST API (`backend`) and a web client (`frontend`).

## Features

- User registration, login and logout with JWT authentication
- Product catalog with images stored on Cloudinary
- Shopping cart and order management
- Online payment with Stripe (test mode in development)
- Transactional emails (for example password reset) sent with Nodemailer
- Secure password hashing and protected routes

## Tech stack

| Area | Technologies |
| --- | --- |
| Frontend | JavaScript, React |
| Backend | Node.js, Express |
| Database | MongoDB (MongoDB Atlas or local), Mongoose |
| Authentication | JSON Web Tokens (JWT) |
| Payment | Stripe |
| Image storage | Cloudinary |
| Email | Nodemailer (SMTP) |

## Prerequisites

- [Node.js](https://nodejs.org/) 18 or later and npm
- A MongoDB database: a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster, or [MongoDB Community Server](https://www.mongodb.com/try/download/community) installed locally
- A [Stripe](https://stripe.com/) account (test keys are enough)
- A [Cloudinary](https://cloudinary.com/) account
- An SMTP account for emails (for example Mailtrap for testing, or Gmail with an app password)

## Project structure

```
Trendify/
├── backend/
│   ├── config/        # Database connection and config.env (not committed)
│   ├── middlewares/   # Authentication and other middlewares
│   ├── models/        # Mongoose models
│   ├── utils/         # Helpers (email sending, ...)
│   └── server.js      # API entry point
├── frontend/          # Web client
├── package.json
└── README.md
```

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/abidifaarah/Trendify.git
cd Trendify
```

### 2. Install the dependencies

The `node_modules` folders are not stored in the repository, so install them in each part of the project:

```bash
# Root (if needed)
npm install

# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

### 3. Configure the environment variables

Create the file `backend/config/config.env`. **This file contains secrets and must never be committed** (it is listed in `.gitignore`).

```env
PORT=4000
NODE_ENV=DEVELOPMENT

# MongoDB
DB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/<database>

# JWT
JWT_SECRET=choose_a_long_random_string
JWT_EXPIRES_TIME=7d
COOKIE_EXPIRES_TIME=7

# Stripe (test keys from https://dashboard.stripe.com/test/apikeys)
STRIPE_API_KEY=pk_test_xxxxxxxxxxxx
STRIPE_SECRET_KEY=sk_test_xxxxxxxxxxxx

# Cloudinary
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=

# Email (SMTP)
SMTP_HOST=
SMTP_PORT=
SMTP_EMAIL=
SMTP_PASSWORD=
SMTP_FROM_NAME=Trendify
SMTP_FROM_EMAIL=
```

> The variable names above are examples. Make sure they match the names used in the code (search for `process.env` in the `backend` folder). For a local MongoDB, use `DB_URI=mongodb://127.0.0.1:27017/trendify`.

Do not put your credentials directly in the source code, and use strong, private passwords for your database and your accounts.

## Run the application

Open two terminals.

**Backend (API):**

```bash
cd backend
npm start
```

Use `npm run dev` instead if a development script with automatic reload is defined in `backend/package.json`.

**Frontend:**

```bash
cd frontend
npm start
```

If the frontend uses Vite, the command is `npm run dev`. Check the `scripts` section of `frontend/package.json`.

The frontend is usually served at **http://localhost:3000** (or **http://localhost:5173** with Vite) and the API at **http://localhost:4000**, depending on the `PORT` you set.

## Testing payments

Stripe is used in test mode, so no real money is charged. Use Stripe's test card:

| Field | Value |
| --- | --- |
| Card number | `4242 4242 4242 4242` |
| Expiry date | Any future date |
| CVC | Any 3 digits |

More test cards are available in the [Stripe documentation](https://docs.stripe.com/testing).

## Troubleshooting

- **MongoDB connection error**: check `DB_URI`, the database user's password, and that your IP address is allowed in MongoDB Atlas (Network Access).
- **`JWT_SECRET` or other variables are `undefined`**: check that `config.env` exists in `backend/config/` and that it is loaded before the database connection.
- **Images do not upload**: check your Cloudinary credentials.
- **Port already in use**: change `PORT` in `config.env` or stop the other process using it.
- **Cannot find module**: run `npm install` in the folder that shows the error.

## Security notes

- `config.env`, `.env` files and `node_modules` are excluded from Git and must never be pushed.
- If a secret key is ever exposed, regenerate it immediately in the provider's dashboard (Stripe, Cloudinary, MongoDB Atlas).

## Author

Developed by **Farah Abidi**.

## License

This project was created for academic purposes.
