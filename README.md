# Netflix Clone 🍿🎬

Welcome to **Netflix.git**, a modern web application that emulates the core functionalities of the popular Netflix streaming platform! Built with React, this project offers a familiar user experience for browsing, authenticating, and discovering movie and TV show content. Dive in and explore a world of entertainment! ✨

## ✨ Features

*   **User Authentication & Sessions** 🔐: Secure sign-up and login powered by Firebase Authentication. Users are seamlessly managed, redirected, and can easily sign out.
*   **Personalized User Data** 👤: User details stored and managed via Firebase Firestore upon registration.
*   **Dynamic Content Library** 🎥: Fetches and displays a vast array of movies and TV shows from The Movie Database (TMDB) API.
*   **Engaging Content Carousels** ↔️: Content organized into horizontally scrollable "Title Cards" carousels, categorized by popular genres, blockbusters, upcoming releases, and more.
*   **Intuitive Navigation** 🧭: A fixed navigation bar with the Netflix logo, category links, search, notifications, and a user profile dropdown. The navbar dynamically adapts its background on scroll.
*   **Immersive Home Page** 🌟: Features a striking hero banner with a featured title, description, and interactive "Play" / "More Info" buttons.
*   **Responsive & Modern UI** 📱💻: A sleek, Netflix-inspired design that adapts beautifully to various screen sizes, ensuring an optimal viewing experience on any device.
*   **Player Page Integration** ▶️: Each title card links to a dedicated "Player" page, ready for content details or playback.
*   **User Feedback System** ✅: Provides clear user feedback and error messages using `react-toastify` for a smooth interaction.

## 🚀 Technologies Used

This project leverages a powerful stack to deliver a robust and engaging user experience.

### Frontend
*   **React** ⚛️: A declarative, component-based JavaScript library for building user interfaces.
*   **Vite** ⚡: A next-generation frontend tooling that provides an incredibly fast development experience.
*   **React Toastify** 🍞: For elegant and customizable notifications and error messages.
*   **CSS / Styled Components (Implied)** 🎨: For responsive and Netflix-like styling.

### Backend & APIs
*   **Firebase Authentication** 🔥: For secure user sign-up, login, and session management.
*   **Firebase Firestore** ☁️: A NoSQL cloud database for storing and syncing user data.
*   **The Movie Database (TMDB) API** 🎬: External API for fetching comprehensive movie and TV show data.

## Getting Started

Follow these steps to get a local copy of the project up and running on your machine.

### Prerequisites

Before you begin, ensure you have the following installed:

*   Node.js (LTS version recommended)
*   npm or Yarn package manager

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/Netflix.git
    cd Netflix
    ```
2.  **Install dependencies:**
    ```bash
    npm install
    # or
    yarn install
    ```
3.  **Configure Environment Variables:**
    Create a `.env` file in the root of your project and add your API keys and Firebase configuration. You will need:
    *   TMDB API Key
    *   Firebase project configuration details (API Key, Auth Domain, Project ID, Storage Bucket, Messaging Sender ID, App ID, Measurement ID)

    ```
    VITE_TMDB_API_KEY=your_tmdb_api_key
    VITE_FIREBASE_API_KEY=your_firebase_api_key
    VITE_FIREBASE_AUTH_DOMAIN=your_firebase_auth_domain
    VITE_FIREBASE_PROJECT_ID=your_firebase_project_id
    VITE_FIREBASE_STORAGE_BUCKET=your_firebase_storage_bucket
    VITE_FIREBASE_MESSAGING_SENDER_ID=your_firebase_messaging_sender_id
    VITE_FIREBASE_APP_ID=your_firebase_app_id
    VITE_FIREBASE_MEASUREMENT_ID=your_firebase_measurement_id
    ```
    *(Note: Variables prefixed with `VITE_` are necessary for Vite to expose them to the client-side code.)*

### Running the Project

Once the dependencies are installed and environment variables are set, you can run the application:

```bash
npm run dev
# or
yarn dev
```

This will start the development server, and the application will typically be accessible at `http://localhost:5173` (or another port if 5173 is in use). Open your browser and navigate to the URL to see the Netflix clone in action!
