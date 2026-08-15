# Club Clothing

A modern e-commerce storefront for browsing clothing collections, managing a shopping cart, authenticating users, and starting a secure checkout flow.

## Features

- Browse product categories and their products
- Explore the full catalog and view category details
- Add, remove, and update item quantities in the shopping cart
- Persist the cart between sessions with Redux Persist
- Create an account or sign in with email/password or Google
- Restrict checkout to authenticated users
- Redirect customers to an external checkout session and show the payment result

## Tech Stack

- React 19 and TypeScript
- React Router
- Redux Toolkit, React Redux, and Redux Persist
- Firebase Authentication and Cloud Firestore
- Styled Components
- React Hook Form and Validator
- Axios

## Getting Started

### Prerequisites

- Node.js 18 or later
- Yarn
- A running checkout API that exposes `POST /create-checkout-session`

### Installation

1. Clone the repository and enter the project directory.

2. Install dependencies:

   ```bash
   yarn install
   ```

3. Create a `.env` file in the project root and set the URL of the checkout API:

   ```env
   REACT_APP_API_URL=http://localhost:3001
   ```

4. Start the development server:

   ```bash
   yarn start
   ```

The application will be available at [http://localhost:3000](http://localhost:3000).

## Available Scripts

| Command | Description |
| --- | --- |
| `yarn start` | Runs the application in development mode. |
| `yarn test` | Starts the test runner in watch mode. |
| `yarn build` | Creates an optimized production build in `build/`. |

## Backend and Firebase

Firebase is used for authentication and product/user data stored in Cloud Firestore. The checkout button sends the cart contents to `${REACT_APP_API_URL}/create-checkout-session`; configure this environment variable to point to a compatible payment backend before testing checkout.

## Project Structure

```text
src/
├── components/   # Reusable UI components
├── config/       # Firebase and environment configuration
├── guards/       # Route protection
├── pages/        # Application pages
├── store/        # Redux store, slices, and selectors
├── types/        # TypeScript models
└── utils/        # Shared utilities
```

## License

This project is intended for educational purposes.
