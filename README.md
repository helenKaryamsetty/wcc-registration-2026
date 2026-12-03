# WomensChristmasCarnival2026

This project was generated with [Angular CLI](https://github.com/angular/angular-cli) version 18.2.21.

## Development server

Run `ng serve` for a dev server. Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

## Code scaffolding

Run `ng generate component component-name` to generate a new component. You can also use `ng generate directive|pipe|service|class|guard|interface|enum|module`.

## Build

Run `ng build` to build the project. The build artifacts will be stored in the `dist/` directory.

## Supabase phone-number uniqueness

After the initial Supabase schema has been created, run
[`20261204000000_unique_registration_phone.sql`](./supabase/migrations/20261204000000_unique_registration_phone.sql)
in Supabase Dashboard > SQL Editor. The migration enforces one registration per phone number and updates the registration RPC to return a duplicate-phone error. If existing registrations contain duplicate numbers, resolve those records before running the migration.

## Deploy to Cloudflare Pages

This project is deployed to Cloudflare as a Worker with static assets. Angular prerenders the site during the build; the browser bundle in `dist/womens-christmas-carnival-2026/browser` is served through the `[assets]` section of `wrangler.toml`.

For Workers Builds (Git-based deployments), use:

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`

`wrangler.toml` sets `not_found_handling = "single-page-application"`, so client-side routes continue to work on refresh.

For a manual deployment, authenticate with Wrangler, then build and deploy:

```sh
npx wrangler login
npm ci
npm run build
npx wrangler deploy
```

Wrangler 4.170.0 requires Node.js 22.12.0 or later, so update Node.js before upgrading Wrangler.

## Running unit tests

Run `ng test` to execute the unit tests via [Karma](https://karma-runner.github.io).

## Running end-to-end tests

Run `ng e2e` to execute the end-to-end tests via a platform of your choice. To use this command, you need to first add a package that implements end-to-end testing capabilities.

## Further help

To get more help on the Angular CLI use `ng help` or go check out the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
