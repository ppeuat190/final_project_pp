Final Dashboard Project

Project Overview
This project is a personal dashboard web application built using HTML, CSS, JavaScript, and Node.js with Express. Users can enter their name, email, and favorite color to update their profile. The dashboard also includes a profile picture preview and a Dark Mode / Light Mode feature.

Live Application used https://final-project-pp.onrender.com

Technologies Used
HTML
CSS
JavaScript
Node.js
Express.js
GitHub
Render
Features include:

Displays a personal profile.

Allows users to update their name, email, and favorite color.

Supports profile picture previews.

Includes Dark Mode and Light Mode.

Uses a responsive frontend.

Displays loading and error messages when communicating with the API.

Uses Express API endpoints to retrieve and submit dashboard information.

Logs incoming server requests.

API Endpoints

GET /api/items

Retrieves dashboard items and the configured greeting message.

POST /api/items

Adds a new dashboard item using JSON data containing:

name

email

color

The server validates that all three fields are provided.
Environment Variables

The application uses the APP_GREETING environment variable to customize the dashboard greeting.
Example:
APP_GREETING=Welcome to Pearon's Final Dashboard!
The application also uses PORT, which is provided automatically by Render. Locally, it defaults to port 3000.

Running the Project Locally

Install Node.js.

Open the project folder in VS Code.

Open the terminal in the project folder.

Install dependencies:

npm install

Set the greeting variable in PowerShell:

$env:APP_GREETING="Welcome to Pearon's Final Dashboard!"

Start the server:

node server.js

Open http://localhost:3000 in a browser.

Deployment Instructions

The application is deployed using Render and connected to the GitHub repository.

Repository: https://github.com/ppeuat190/final_project_pp

Build command: npm install

Start command: node server.js

Environment variable: APP_GREETING

Render installs the required dependencies and starts the Express server during deployment.

Notes

Dashboard items are currently stored in memory on the server. So they are not permanently saved in a database and may reset when the server restarts.