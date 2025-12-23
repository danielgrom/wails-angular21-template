
# Wails + Angular 21

This project uses [Wails 2.11](https://wails.io/) with a **Angular 21** frontend.

## Structure

- Backend: Go (Wails)
- Frontend: Angular 21 (src/, dist/)
- Integration: Communication via wailsjs (TypeScript wrapper for Go)

## Configuration

Main configuration files are `wails.json` and `angular.json`.

## Development

1. Install frontend dependencies:
	```sh
	cd frontend
	npm install
	```
2. Start integrated development mode:
	```sh
	wails dev
	```
	This runs the Go backend and Angular with hot reload.

## Production Build

To generate the final executable:

```sh
wails build
```

The Angular build will be generated in `frontend/dist/frontend` and packaged by Wails.

## Notes

- The Angular frontend communicates with the Go backend via a TypeScript wrapper in `src/app/Greet.ts`.
- Assets (images, fonts) are in `frontend/src/assets`.
- The Angular entry file is `frontend/src/main.ts`.

---
Project migrated from Vite to Angular 21.
