# Projet Playwright – POM + partage de token entre scénarios

## Installation
```bash
npm install
npx playwright install
```

## Lancer les tests
```bash
npm test            # tout (setup -> api + ui)
npm run test:api
npm run test:ui
npm run report      # rapport HTML
```

## Architecture
```
src/
  config/env.ts           URLs et identifiants (surchargeables via variables d'environnement)
  pages/                  Page Objects (UI) : BasePage, LoginPage, InventoryPage, CartPage
  api/                    API Objects : AuthApi, BookingApi
  fixtures/fixtures.ts    Injection des objets dans les tests + fixture authToken
  utils/sharedState.ts    Stockage du token / bookingId entre scénarios
tests/
  setup/auth.setup.ts     Scénarios PRODUCTEURS (token + session UI)
  api/booking.spec.ts     Scénarios CONSOMMATEURS (token + bookingId)
  ui/                     Scénarios UI
```

## Comment le token circule
1. `auth.setup.ts` appelle `POST /auth`, puis `SharedState.set('authToken', token)`.
2. Le projet `setup` est déclaré en `dependencies` des projets `api` et `ui` dans `playwright.config.ts` : il s'exécute toujours en premier.
3. Les tests reçoivent le token via la fixture `authToken` (ou `SharedState.get`).
4. Un test peut aussi produire une donnée pour le suivant (`bookingId`) grâce à `mode: 'serial'`.

Cibles de démonstration : https://restful-booker.herokuapp.com (API) et https://www.saucedemo.com (UI).
