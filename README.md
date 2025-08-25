# FrontendAngular

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 20.1.6.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.

```
Angular-Frontend
├─ .angular
├─ .editorconfig
├─ angular.json
├─ package-lock.json
├─ package.json
├─ public
│  └─ favicon.ico
├─ README.md
├─ src
│  ├─ app
│  │  ├─ app.config.ts
│  │  ├─ app.css
│  │  ├─ app.html
│  │  ├─ app.routes.ts
│  │  ├─ app.spec.ts
│  │  ├─ app.ts
│  │  ├─ core
│  │  │  ├─ models
│  │  │  │  ├─ api-response.model.ts
│  │  │  │  ├─ cart-item.model.ts
│  │  │  │  ├─ invoice-item.model.ts
│  │  │  │  ├─ invoice.model.ts
│  │  │  │  ├─ product.model.ts
│  │  │  │  └─ user.model.ts
│  │  │  └─ services
│  │  │     ├─ api.service.spec.ts
│  │  │     ├─ api.service.ts
│  │  │     ├─ auth.service.spec.ts
│  │  │     └─ auth.service.ts
│  │  └─ features
│  │     ├─ auth
│  │     │  └─ login
│  │     │     ├─ login.component.css
│  │     │     ├─ login.component.html
│  │     │     ├─ login.component.spec.ts
│  │     │     └─ login.component.ts
│  │     ├─ manager
│  │     │  └─ pages
│  │     │     ├─ layout
│  │     │     │  ├─ layout.component.css
│  │     │     │  ├─ layout.component.html
│  │     │     │  ├─ layout.component.spec.ts
│  │     │     │  └─ layout.component.ts
│  │     │     └─ manager-layout
│  │     │        ├─ manager-layout.component.css
│  │     │        ├─ manager-layout.component.html
│  │     │        ├─ manager-layout.component.spec.ts
│  │     │        └─ manager-layout.component.ts
│  │     └─ user
│  │        ├─ models
│  │        │  └─ cart-item-response.model.ts
│  │        ├─ pages
│  │        │  ├─ cart
│  │        │  │  ├─ cart.component.css
│  │        │  │  ├─ cart.component.html
│  │        │  │  ├─ cart.component.spec.ts
│  │        │  │  └─ cart.component.ts
│  │        │  ├─ dashboard
│  │        │  │  ├─ dashboard.component.css
│  │        │  │  ├─ dashboard.component.html
│  │        │  │  ├─ dashboard.component.spec.ts
│  │        │  │  └─ dashboard.component.ts
│  │        │  ├─ invoice-list
│  │        │  │  ├─ invoice-list.commponent.css
│  │        │  │  ├─ invoice-list.commponent.html
│  │        │  │  ├─ invoice-list.commponent.spec.ts
│  │        │  │  └─ invoice-list.commponent.ts
│  │        │  ├─ layout
│  │        │  │  ├─ layout.component.css
│  │        │  │  ├─ layout.component.html
│  │        │  │  ├─ layout.component.spec.ts
│  │        │  │  └─ layout.component.ts
│  │        │  └─ product-list
│  │        │     ├─ product-list.component.css
│  │        │     ├─ product-list.component.html
│  │        │     ├─ product-list.component.spec.ts
│  │        │     └─ product-list.component.ts
│  │        └─ services
│  │           ├─ cart-item.service.spec.ts
│  │           ├─ cart-item.service.ts
│  │           ├─ cart.service.spec.ts
│  │           ├─ cart.service.ts
│  │           ├─ invoice
│  │           │  ├─ invoice.service.spec.ts
│  │           │  └─ invoice.service.ts
│  │           ├─ product.service.spec.ts
│  │           └─ product.service.ts
│  ├─ index.html
│  ├─ main.ts
│  └─ styles.css
├─ tsconfig.app.json
├─ tsconfig.json
└─ tsconfig.spec.json

```