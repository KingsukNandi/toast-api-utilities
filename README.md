# Toast APIs — utility scripts

Simple utilities to authenticate with Toast and fetch orders in bulk. The project contains two small scripts:

- `auth.js` — obtains a Bearer token using client credentials (prints JSON response).
- `getMultipleOrders.js` — fetches orders for a single business date and writes the raw response to `output.json`.

Prerequisites

- Node.js 18+ (bundled global fetch and modern ESM support).
- A Toast clientId / clientSecret (for `auth.js`) and a restaurant external id + a valid Bearer token (for `getMultipleOrders.js`).

Install

1. From the project root run:
   - fish: `npm install`

Note: this project uses the built-in Node `fs` module; no extra packages are required for runtime if using Node 18+.

Running

- Get a token (optional):
  - fish: `node auth.js`
  - The script prints the JSON response — copy the returned token (access token / bearer token) to use with `getMultipleOrders.js`.

- Fetch orders for a date:
  - fish: `node getMultipleOrders.js`
  - The script writes the API response to `output.json` in the project folder and logs `File written successfully!` on success.

Customizations

- Dates: `getMultipleOrders.js` sets `now` as `new Date("2026-02-11")` and builds `startDate`/`endDate` for that day. To fetch a different date either modify the `now` value or replace the logic with:

  - Use an environment variable (recommended):
    - fish: `set -x TOAST_BUSINESS_DATE 2026-02-11`
    - In code read `process.env.TOAST_BUSINESS_DATE` and parse it with `new Date(...)`.

- Authorization / Restaurant id:
  - In `getMultipleOrders.js` replace the hard-coded `Toast-Restaurant-External-ID` and `Authorization` header values with environment variables, for example `process.env.TOAST_RESTAURANT_EXTERNAL_ID` and `process.env.TOAST_BEARER_TOKEN`.
  - Example (fish):
    - `set -x TOAST_RESTAURANT_EXTERNAL_ID your-restaurant-id`
    - `set -x TOAST_BEARER_TOKEN "Bearer ey..."`

- Pagination and query params:
  - The file builds a `query` with `URLSearchParams` but the current fetch uses only `startDate`/`endDate`. If you need pagination, append `&${query}` to the request URL and change the values in the `URLSearchParams` call.

Suggestions / next steps

- Add a small helper to `auth.js` to persist the token to a file (or environment) and have `getMultipleOrders.js` read it dynamically.
