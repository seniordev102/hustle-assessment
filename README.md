Got it! Here's an updated version of the `README.md` file that includes instructions on how to use an `.env` file for storing the backend URL. This will make it easier to manage environment-specific configurations (like backend URLs) in development and production.

---

# Feed App

This is a mobile application built using **React Native** (with Expo) and **Node.js** (with Express). It allows users to view and search items fetched from a backend API with pagination and infinite scroll functionality.

## Features

* Search for items with debounced input.
* Infinite scroll and pagination to load more items.
* A simple and clean profile page.
* Responsive design optimized for both mobile and web.

---

## Table of Contents

* [Development Environment Setup](#development-environment-setup)

  * [Backend Setup](#backend-setup)
  * [Frontend Setup](#frontend-setup)
  * [Setting up the .env File](#setting-up-the-env-file)
* [Technical Decisions](#technical-decisions)

  * [Backend](#backend)
  * [Frontend](#frontend)
* [App Functionality](#app-functionality)
* [Pros & Cons](#pros--cons)
* [Further Improvements](#further-improvements)
* [CI/CD Pipeline](#cicd-pipeline)
* [Contributing](#contributing)

---

## Development Environment Setup

### Backend Setup

1. Clone the repository and navigate to the `backend` folder.

   ```bash
   git clone https://github.com/seniordev102/hustle-assessment.git
   cd hustle-assessment/backend
   ```

2. Run `npm install` to install the dependencies.

   ```bash
   npm install
   ```

3. Start the backend with `npm start`.

   ```bash
   npm start
   ```

   This will start the Express server on `http://localhost:5000`.

### Frontend Setup

1. Clone the repository and navigate to the `frontend-app` folder.

   ```bash
   git clone https://github.com/seniordev102/hustle-assessment.git
   cd hustle-assessment/frontend-app
   ```

2. Install Expo CLI if you don't have it already.

   ```bash
   npm install -g expo-cli
   ```

3. Run `npm install` to install the frontend dependencies.

   ```bash
   npm install
   ```

4. Start the app with `expo start`.

   ```bash
   expo start
   ```

   This will open the app in the browser or on a connected mobile device (using Expo Go).

### Setting up the .env File

1. In the `frontend-app` directory, create a `.env` file in the root if it doesn't exist.

   ```bash
   touch .env
   ```

2. Add the following line to your `.env` file to set the backend URL. You can update this URL as per your backend server (e.g., localhost for development or a production server URL).

   ```env
   EXPO_PUBLIC_API_URL=http://localhost:5000
   ```

3. In the `frontend-app` code, use the `process.env` to dynamically get the backend URL from the `.env` file.

   Example:

   ```typescript
   const backendUrl = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:5000';
   ```

4. Ensure that `.env` is added to your `.gitignore` file so that sensitive information doesn't get pushed to version control.

   ```bash
   echo ".env" >> .gitignore
   ```

---

## Technical Decisions

### Backend

* **Express.js** with **TypeScript** was used for the backend to ensure type safety and scalability.
* **In-memory data** is used for simplicity in the demo, but this should be replaced with a database like MongoDB or PostgreSQL for production.
* Pagination and search features were implemented to optimize the loading of items, reducing the load on the backend.

### Frontend

* **React Native** was used for building the mobile application, leveraging the **Expo** framework for rapid development and testing.
* **Axios** is used for making API requests and fetching data from the backend.
* A **debounced search** feature was implemented for a smoother user experience, reducing unnecessary API requests.
* **Infinite scrolling** is used to load more items when the user reaches the end of the list.

---

## App Functionality

### 1. **Item List Page (Feed)**

* **Search Bar**: Allows the user to search for items by typing a keyword. The search input is debounced to prevent multiple API calls while typing.
* **Pagination**: The app uses pagination to load 10 items at a time from the backend. The next set of items is loaded when the user reaches the bottom of the list.
* **Loading State**: An **Activity Indicator** is displayed while the app is fetching data.

### 2. **Account Page**

* **Profile Card**: Displays user information such as the username and email.
* **Logout Button**: Provides a "Logout" button (using `TouchableOpacity`) to log out the user (currently non-functional).

---

## Pros & Cons

### Pros

* **Performance**: Infinite scroll ensures that the app does not load all items at once, improving performance.
* **User Experience**: The debounced search function provides a smooth search experience without overloading the backend with requests.
* **Scalability**: Using Express with TypeScript and React Native with Expo makes it easy to scale the app and add more features.
* **Clean UI**: The UI is responsive and designed to look good on both mobile and web platforms.

### Cons

* **In-memory storage**: Currently, items are stored in memory, which is not suitable for production. A database should be integrated.
* **No Authentication**: There is no real authentication flow implemented yet (such as JWT or OAuth).
* **Limited Backend Functionality**: Only basic features like pagination and search are supported; more complex features (e.g., sorting, filtering) could be added.

---

## Further Improvements

1. **Backend Enhancements**:

   * **Database Integration**: Use a database (e.g., MongoDB, PostgreSQL) for storing items and user data instead of in-memory storage.
   * **Authentication**: Implement JWT or OAuth authentication for user login/logout.
   * **Sorting and Filtering**: Implement sorting and filtering options for the items.

2. **Frontend Enhancements**:

   * **State Management**: Consider using a state management library like Redux for more complex state handling.
   * **Error Handling**: Implement better error handling in both frontend and backend, especially for network failures.

3. **CI/CD Pipeline**:

   * **Automate Testing**: Set up unit tests and integration tests for both frontend and backend.
   * **Continuous Deployment**: Use GitHub Actions or another CI/CD service to automate deployment to platforms like Heroku, AWS, or DigitalOcean.

---

## CI/CD Pipeline

### GitHub Actions

1. **Testing**: Set up GitHub Actions to run tests whenever code is pushed or a pull request is made.
2. **Deployment**: Automatically deploy the backend to a platform like Heroku or AWS.
3. **Frontend Deployment**: Use Expo's build and deployment services to deploy the app to stores (iOS App Store / Google Play).

---

## Contributing

We welcome contributions! If you want to contribute to the project, please follow these steps:

1. Fork the repository and clone it to your local machine.
2. Create a new branch for your feature or bug fix.
3. Make your changes and test them.
4. Submit a pull request describing your changes.

---

### License

This project is licensed under the MIT License - see the [LICENSE](./LICENSE) file for details.

---

### Acknowledgements

* [React Native](https://reactnative.dev/)
* [Expo](https://expo.dev/)
* [Express](https://expressjs.com/)
* [Axios](https://axios-http.com/)

---

This updated README includes the use of a `.env` file for storing the backend URL, along with other essential setup and project details. It also gives a brief overview of the development environment and functionality of the Feed App.
