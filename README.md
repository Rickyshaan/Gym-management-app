# Gym Management System

A simple, local Gym Management System built with Node.js, Express, and MySQL. This application allows gym administrators to manage members, trainers, equipment, payments, and supplements.

## Features

- **Authentication**: Secure login system.
- **User Management**: Register and manage gym members, including their contact information and assigned trainer.
- **Trainer Management**: Manage trainer details and assignments.
- **Equipment Tracking**: Keep track of gym equipment, types, and manufacturers.
- **Payment & Plans**: Record user payments, subscription plans, and any additional supplement charges.
- **Supplement Tracking**: Manage inventory of supplements and dietary products.

## Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MySQL (using `mysql2` module)
- **Frontend**: HTML, CSS (served statically)

## Project Structure

- `app.js`: Main application entry point and server configuration.
- `routes/`: Express routes for different entities (`auth`, `user`, `trainer`, `equipment`, `payment`, `supplement`).
- `public/`: Static front-end assets (HTML, CSS).
- `db/`: Database configuration (`database.js`) and setup scripts (`setup.sql`).

## Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Rickyshaan/Gym-management-app.git
   cd Gym-management-app
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Database Setup:**
   - Ensure you have MySQL installed and running locally.
   - Execute the SQL script located in `db/setup.sql` to create the `gymdb` database and all required tables.
   - You may need to update the connection credentials in `db/database.js` to match your local MySQL setup.

4. **Start the Application:**
   ```bash
   npm start
   ```
   The server will start and be accessible at `http://localhost:3000`.