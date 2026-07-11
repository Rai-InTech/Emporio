# Basic E-commerce Store

A beginner-friendly but professional ecommerce website built with Node.js, Express, MySQL, and vanilla HTML/CSS/JS.

## Features
- Complete MVC Architecture
- MySQL Database Integration
- Responsive Design (Mobile, Tablet, Desktop)
- Dynamic Product Fetching
- LocalStorage based Shopping Cart
- Custom CSS (No frameworks)
- Deployment ready for Amazon Linux EC2

## Requirements
- Node.js (v14+)
- MySQL Server

## Setup Instructions

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Database Setup**
   - Ensure your MySQL server is running.
   - Run the SQL script located in `db/database.sql` to create the schema and insert sample data.

3. **Environment Configuration**
   - Copy `.env.example` to a new file named `.env`.
   - Update the `.env` file with your actual MySQL credentials.

4. **Start the Server**
   ```bash
   npm start
   ```
   The application will run on `http://localhost:3000`.

## Project Structure
- `/controllers`: Request handling logic
- `/models`: Database interactions
- `/routes`: Express route definitions
- `/views`: Vanilla HTML pages
- `/public`: Static assets (CSS, JS, Images)
- `/db`: Database scripts and connection config
