# PictoFest 2027 Admin Frontend

This is the admin web application for PictoFest. Administrators use it to control registrations, payments, images, and entries.

The application is a frontend only. It gets its data from a different backend service.

## Functions

| Page | URL | Function |
| --- | --- | --- |
| Login | `/` | Log in as an administrator. |
| Home | `/dashboard` | See totals and charts. |
| Early Bird | `/dashboard/earlybird` | See unused codes and make new codes. |
| Picsoreel Analytics | `/dashboard/picsoreel` | See the status counts for each event. |
| Leaderboard | `/dashboard/leaderboard` | See the votes and the top five entries. |
| Users | `/dashboard/users` | Search users. Filter them by college type. |
| Events | `/dashboard/events` | See events. Download a CSV file for each event. |
| Payments | `/dashboard/payments` | Approve or reject payments. |
| Images | `/dashboard/images` | Approve, reject, or download images. |
| Physical Submission | `/dashboard/physubmission` | Record that a physical item arrived. |
| Entries | `/dashboard/entries` | See final entries. Download images and a CSV file. |
| Votes | `/dashboard/votes` | See the vote count for each entry. |

The `/dashboard/homepage` page shows sample data only. The menu does not have a link to it.

## Access levels

The menu shows links as follows:

| Account type | Menu links |
| --- | --- |
| Full access | All pages |
| Restricted access | All pages except Leaderboard and Votes |
| Other accounts | Home and Early Bird |

The usernames for each level are in `app/components/Sidebar.jsx`.

**WARNING:** These rules only control the browser. A user can type a page URL directly. The backend must do the permission check for each request.

## Requirements

- Node.js 18.18 or later. Version 20 or later is recommended.
- npm.
- The URL of the PictoFest backend API.
- An administrator account on the backend.

## Setup

1. Install the dependencies:

   ```bash
   npm ci
   ```

2. Copy `.env.example` to `.env.local`.
3. Set the backend URL in `.env.local`:

   ```bash
   NEXT_PUBLIC_BASE_URL=https://your-backend.example.com/api
   ```

   Use the path prefix that your backend uses. Do not add a `/` at the end.

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open <http://localhost:3000>.

**CAUTION:** The browser can read all variables that start with `NEXT_PUBLIC_`. Do not put secrets in these variables.

## Production

1. Set `NEXT_PUBLIC_BASE_URL` in the build environment.
2. Make the build:

   ```bash
   npm run build
   ```

3. Start the server:

   ```bash
   npm start
   ```

Next.js writes the value of `NEXT_PUBLIC_BASE_URL` into the build. If you change the value, make a new build.

## Checks

```bash
npm run lint
```

There are no automated tests.

## Structure

```text
app/
  page.jsx          Login page
  layout.jsx        Root layout and toast messages
  api.js            HTTP client
  context/          Authentication state
  components/       Sidebar, charts, and table rows
  dashboard/        Admin pages
public/             Images
```

## Technology

Next.js 15, React 18, Tailwind CSS, Axios, Chart.js, Recharts, and Sonner.