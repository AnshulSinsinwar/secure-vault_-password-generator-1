# Secure Vault: Password Generator (Next.js)

This is a web application where a user can generate a strong password, save it to a personal vault, and view/edit/delete saved entries. The application prioritizes speed, simplicity, and privacy by using client-side, end-to-end encryption. The encrypted vault is persisted to a MongoDB backend.

This project was bootstrapped with `create-next-app`.

## Features

-   **Password Generator**: Customizable length, inclusion of numbers/symbols, and exclusion of look-alike characters.
-   **Secure Authentication**: A master password is used to encrypt, decrypt, and unlock the vault. It is never sent to the server.
-   **Persistent Vault**: Store entries with a title, username, password, URL, and notes in a MongoDB database.
-   **Client-Side E2E Encryption**: The entire vault is encrypted in the browser before being sent to the server for storage.
-   **Copy to Clipboard**: Easily copy passwords with an auto-clear feature after 20 seconds.
-   **Search**: Filter vault items by title, username, or URL.
-   **Dark Mode**: Toggle between light and dark themes.

## Tech Stack

-   **Framework**: [Next.js](https://nextjs.org/)
-   **Library**: [React](https://reactjs.org/)
-   **Database**: [MongoDB](https://www.mongodb.com/)
-   **Styling**: [Tailwind CSS](https://tailwindcss.com/)

## Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

You need to have [Node.js](https://nodejs.org/en/) (version 18.x or later) and npm installed on your machine.

### Installation

1.  Clone the repository to your local machine:
    ```bash
    git clone <repository-url>
    cd <repository-folder>
    ```

2.  Install the project dependencies:
    ```bash
    npm install
    ```

### Backend Setup (MongoDB)
This application now uses a MongoDB backend to persist the encrypted vault data.

1.  **Create a MongoDB Atlas Cluster**: Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) and create a free cluster.

2.  **Get Connection String**: Once the cluster is set up, get your connection string. It will look something like `mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority`.

3.  **Set Environment Variable**: Create a file named `.env.local` in the root of the project and add your connection string:
    ```
    MONGODB_URI=your_mongodb_connection_string
    ```
    

4.  **Restart Server**: If the development server was running, restart it (`npm run dev`) to load the new environment variable.

The backend API (`/api/vault`) will now use this database to store and retrieve a single document containing the entire encrypted vault.

### Running the Application

1.  **Development Mode**:
    To run the app in development mode with hot-reloading, use the following command:
    ```bash
    npm run dev
    ```
    Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

2.  **Production Build**:
    To build the application for production, run:
    ```bash
    npm run build
    ```
    This will create an optimized build in the `.next` folder.

3.  **Start Production Server**:
    To run the production build locally, use:
    ```bash
    npm run start
    ```
    This will start a server on [http://localhost:3000](http://localhost:3000).

## Note on Cryptography

This application implements strong client-side, end-to-end encryption using the standard **Web Crypto API**.

-   **Key Derivation**: Your master password is never sent to the server. It is used client-side to derive a 256-bit encryption key using PBKDF2 with 100,000 iterations and a unique salt.
-   **Encryption**: The entire vault is encrypted as a single JSON blob using AES-256-GCM, which is an authenticated encryption standard providing both confidentiality and integrity. A unique Initialization Vector (IV) is generated for each encryption operation.
-   **Storage**: Only the encrypted data (ciphertext), along with the non-secret salt and IV, are sent to the MongoDB server. Without the master password, this data is practically impossible to decrypt.
