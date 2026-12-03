# WomensChristmasCarnival2026

This project was generated with [Angular CLI](https://github.com/angular/angular-cli) version 18.2.21.

## Development server

Run `ng serve` for a dev server. Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

## Code scaffolding

Run `ng generate component component-name` to generate a new component. You can also use `ng generate directive|pipe|service|class|guard|interface|enum|module`.

## Build

Run `ng build` to build the project. The build artifacts will be stored in the `dist/` directory.

## Deploy to Cloudflare Pages

This project is configured for a static Cloudflare Pages deployment. Angular prerenders the site during the build; the browser bundle is published from `dist/womens-christmas-carnival-2026/browser`.

For Git-based deployments, connect this repository to Cloudflare Pages and use:

- Build command: `npm run build`
- Build output directory: `dist/womens-christmas-carnival-2026/browser`

For a manual deployment, authenticate with Wrangler, create the Pages project once, then build and deploy:

```sh
npx wrangler login
npx wrangler pages project create womens-christmas-carnival-2026
npm ci
npm run build
npm run pages:deploy
```

The `wrangler.toml` file records the Pages output directory. Cloudflare Pages serves the Angular app as an SPA, so client-side routes continue to work on refresh.

## Running unit tests

Run `ng test` to execute the unit tests via [Karma](https://karma-runner.github.io).

## Running end-to-end tests

Run `ng e2e` to execute the end-to-end tests via a platform of your choice. To use this command, you need to first add a package that implements end-to-end testing capabilities.

## Further help

To get more help on the Angular CLI use `ng help` or go check out the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
