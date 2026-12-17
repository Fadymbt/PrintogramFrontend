# Printogram Frontend

Angular web app for **Printogram**, a 3D-model sharing and print-management platform built for a university 3D printing lab. Users share G-code models and updates, comment and like, preview models in 3D, and send prints to the lab's printers. Admins manage users, printers and who can use which printer.

Backend: [PrintogramBackend](https://github.com/Fadymbt/PrintogramBackend) (Node.js, Express, MongoDB)

[![Build](https://github.com/Fadymbt/PrintogramFrontend/actions/workflows/build.yml/badge.svg?branch=main)](https://github.com/Fadymbt/PrintogramFrontend/actions/workflows/build.yml)

## Features

- **Feed:** post updates with an attached model, like and comment, and filter to your own posts
- **Model library:** upload `.gcode` files with a progress bar, preview them in 3D, download and delete them
- **Printing:** pick a model and a printer, then follow the queue, progress and remaining time of your prints
- **Profile:** profile picture upload and password change
- **Admin pages:** create and remove users, grant admin rights, add and remove printers, and manage printer access
- **Auth:** JWT login, route guards for logged-in users and admins, and an HTTP interceptor that attaches the token and logs out on an expired session

## Tech stack

Angular 22 · TypeScript · RxJS · Angular Material · Bootstrap 5 · gcode-preview (three.js) · nginx · Docker

## Architecture

```mermaid
flowchart LR
    Browser -- serves app --> Nginx[nginx container]
    Browser -- REST + JWT --> API[Printogram backend :3000]
    API --> DB[(MongoDB)]
    API --> Files[(uploaded files)]
```

The frontend is a static app. The browser calls the backend directly at the address in `src/environments/environment.ts`, and uploaded files and profile pictures are loaded from the backend too.

## My role

This was a university team project with two non-technical teammates. I designed and built the whole architecture of both the frontend and the backend, and led the team. My teammates added features for the 3D printing lab simulation, following the structure and guidance I set.

## Getting started

Start the backend first (see its [Getting started](https://github.com/Fadymbt/PrintogramBackend#getting-started)). It runs at `http://localhost:3000`.

### Run with Docker

```bash
git clone https://github.com/Fadymbt/PrintogramFrontend.git
cd PrintogramFrontend
docker build -t printogram-frontend .
docker run -d --name printogram-frontend -p 8080:80 printogram-frontend
```

Open http://localhost:8080 and log in with the admin account you created with the backend's `seed.js`.

If the backend runs somewhere else, pass its address when building:

```bash
docker build --build-arg API_URL=https://api.example.com -t printogram-frontend .
```

### Develop

```bash
npm ci
npx ng serve
```

Open http://localhost:4200. The page reloads on every save.

## Project structure

```
src/app/components/   pages and UI pieces (feed, printing, admin pages, dialogs)
src/app/service/      HTTP services, one per backend area
src/app/helpers/      route guards and HTTP interceptors
src/app/pipes/        fileUrl pipe for files served by the backend
src/environments/     backend address
nginx.conf            serves the built app, sends unknown routes to index.html
```

## History

Started in 2021 on Angular 11 with Firebase Storage for uploads. In 2026 it was moved to Angular 22: uploads now go to the backend instead of Firebase, the UI moved to Bootstrap 5, and the app got a Docker image and CI.

## License

[MIT](LICENSE)
