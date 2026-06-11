# Backend

## Technologies

* Node.js
* Express.js
* PostgreSQL
* Prisma
* JWT
* bcryptjs

## Installation

npm install

## Environment Variables

Create a .env file:

DATABASE_URL=your_postgresql_url

JWT_SECRET=your_secret_key

PORT=5000

## Prisma Commands

npx prisma generate

npx prisma migrate dev

## Run Server

npm run dev

## API Endpoints

### Authentication

POST /api/auth/register

POST /api/auth/login

### Media

POST /api/media/upload

GET /api/media

GET /api/media/:id

### Wallet

GET /api/wallet

GET /api/wallet/history

### Unlock

POST /api/media/:id/unlock
