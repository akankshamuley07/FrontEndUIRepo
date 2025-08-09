Project Overview
This project is an Angular-based web application named Capstone. It provides a platform for users to manage plans, register accounts, and view usage details. The application is built with modular components and services, ensuring scalability and maintainability. It also includes server-side rendering (SSR) for improved performance and SEO.

Features
User Authentication
Login: Users can log in using their credentials. The login process validates inputs and stores authentication tokens in localStorage.
Registration: New users can register by providing personal details, including name, email, phone number, and address.
Plan Management
Search Plans: Users can search for available plans based on location and other criteria.
Subscribe/Unsubscribe: Users can subscribe to or unsubscribe from plans.
Plan Approval: Admins can approve or reject pending plans.
Dashboard
Displays user-specific information, including the username retrieved from localStorage.
Usage Details
Provides detailed usage statistics for users, including monthly and overall usage data visualized through charts.
Admin Features
User Approval: Admins can approve or reject new user registrations.
Plan Approval: Admins can manage pending plans submitted by users.
Technical Details
Frontend
Framework: Angular
UI Components: Angular Material
Forms: Reactive Forms for validation and data binding
Charts: PrimeNG Chart for data visualization
Backend
Server-Side Rendering: Implemented using Angular SSR with Express.js.
API Integration: Services like LoginService, UserService, and PlansService handle API communication.
Routing
Configured using Angular Router with lazy loading for modular components.
State Management
Local storage is used to persist user authentication tokens and other session data.
Project Structure
Key Directories
src/app/pages: Contains components for user-facing pages like login, registration, dashboard, and plans.
src/app/service: Contains services for API communication and business logic.
src/app/user: Contains components related to user-specific functionalities like searching plans.
src/server.ts: Entry point for server-side rendering.
Installation and Usage
Prerequisites
Node.js
Angular CLI
Installation
Clone the repository.
Run npm install to install dependencies.
Development
Start the development server: npm start.
Build
Build the project: npm run build.
SSR
Serve the SSR build: npm run serve:ssr:capstone.
 
