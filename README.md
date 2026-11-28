# My Portfolio

This project keeps the original React portfolio pages and adds the COMP229 Assignment 3 API, authentication, roles, and admin editing screens.

## Install dependencies

Run these commands from this project folder:

```powershell
npm install --prefix client
npm install --prefix mern_skeleton
```

## Configure MongoDB and create the administrator

Copy the example file and edit it:

```powershell
Copy-Item .\mern_skeleton\.env.example .\mern_skeleton\.env
notepad .\mern_skeleton\.env
```

For a local MongoDB server that Compass connects to at `localhost:27017`, keep the example `MONGODB_URI`. For Atlas, replace it with your new Atlas connection string. Replace the JWT and admin example values with your own. Do not share or commit `.env`.

Install the backend dependencies and create the administrator account:

```powershell
npm install --prefix mern_skeleton
npm run seed:admin --prefix mern_skeleton
```

The same email can be seeded again to update that account’s password and Admin role. Public sign-up only creates regular User accounts. If the old embedded Atlas connection used a real password, rotate it with your database provider.

## Start the app

Keep the first PowerShell window open and start the backend:

```powershell
npm run dev --prefix mern_skeleton
```

Open a second PowerShell window in this project folder and start the portfolio frontend:

```powershell
npm run dev --prefix client
```

Open the local address printed by Vite. The frontend forwards `/api` and `/auth` requests to the backend on port 3000.
