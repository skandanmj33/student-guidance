# Student Guidance Platform

A web application designed to help students discover the right entrance exams and career paths based on their interests and strengths. It features a personalized career quiz, exam browsing, and detailed information about each exam.

## Tech Stack
* **Frontend:** Next.js, React, CSS Modules
* **Backend:** Next.js API Routes, Node.js

## Project Architecture
The project is strictly structured into three layers to ensure a clean separation of concerns:
* **`src/frontend`**: React components and UI logic.
* **`src/backend`**: Services and business logic for handling data requests.
* **`src/database`**: Data storage and retrieval methods.

## Prerequisites
Before you begin, ensure you have the following installed on your machine:
* [Node.js](https://nodejs.org/) (Version 18 or higher recommended)
* [npm](https://www.npmjs.com/) (usually comes with Node.js)

## Setup and Installation

Follow these steps to get the project running on your local machine:

1. **Navigate to the project directory** (if you aren't already there):
   ```bash
   cd student-guidance
   ```

2. **Install the dependencies**:
   Run the following command to download all required packages:
   ```bash
   npm install
   ```

3. **Start the development server**:
   Run this command to start the application locally:
   ```bash
   npm run dev
   ```

4. **Open the application**:
   Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Available Scripts

In the project directory, you can run:

* `npm run dev`: Starts the development server.
* `npm run build`: Builds the app for production.
* `npm run start`: Runs the built app in production mode.
* `npm run lint`: Runs the linter to catch potential code issues.
