# Entropy Adventure

This is a React/Vite application with a Node.js/Express server for production serving.

## Prerequisites

- Node.js (v18+ recommended)
- pnpm (This project uses [pnpm](https://pnpm.io/) for package management)

## Installation

Install the dependencies:

```bash
pnpm install
```

## Development

To start the development server:

```bash
pnpm dev
```

The application will be available at `http://localhost:3000`.

## Production

To build the application for production:

```bash
pnpm build
```

To start the production server:

```bash
pnpm start
```

## Environment Variables

The application uses the following environment variables. You can set them in a `.env` file in the root directory:

- `VITE_OAUTH_PORTAL_URL`: The URL for the OAuth portal.
- `VITE_APP_ID`: The App ID for OAuth.
- `VITE_ANALYTICS_ENDPOINT`: Endpoint for analytics.
- `VITE_ANALYTICS_WEBSITE_ID`: Website ID for analytics.

If these are not set, some features (like authentication or analytics) might not work as expected.
