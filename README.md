# RET'Z MART — Spring Boot Backend

A REST API backend for the RET'Z MART e-commerce frontend, covering products, categories,
authentication, cart, wishlist, orders/checkout, and promo codes.

## Stack
- Java 17, Spring Boot 3.3.2
- Spring Web, Spring Data JPA, Spring Security
- JWT auth (`jjwt` 0.11.5), BCrypt password hashing
- H2 in-memory DB by default (zero setup) — MySQL profile included for production

## Running it

```bash
# default: H2 in-memory, auto-seeded with ~324 products across 9 categories
mvn spring-boot:run

# or, against MySQL (create a local DB `retzmart`, update creds in application.yml first)
mvn spring-boot:run -Dspring-boot.run.profiles=mysql
```

The app starts on `http://localhost:8080`. On first boot, `DataSeeder` populates the
product catalog and a `WELCOME10` promo code (10% off), mirroring the original
frontend's mock data generator.

H2 console (dev only): `http://localhost:8080/h2-console`
JDBC URL: `jdbc:h2:mem:retzmart`, user `sa`, blank password.

## Auth model

- `POST /api/auth/signup` / `/api/auth/login` return a JWT.
- `POST /api/auth/guest` mints a throwaway guest account + JWT, powering the
  frontend's "Proceed as Guest" checkout flow.
- Send the token on every subsequent request: `Authorization: Bearer <token>`.
- Public (no token needed): product browsing, categories, auth endpoints.
- Everything else (cart, wishlist, orders) requires a valid JWT.

## Key endpoints

| Method | Path | Notes |
|---|---|---|
| POST | `/api/auth/signup` | name, email, password |
| POST | `/api/auth/login` | email, password |
| POST | `/api/auth/guest` | no body — instant guest session |
| GET | `/api/categories` | static category list for the top nav bar |
| GET | `/api/products` | filters: `category, keyword, maxPrice, minRating, minDiscount, newOnly, sort, page, size` |
| GET | `/api/products/{id}` | product detail (drives the quick-view modal) |
| GET | `/api/products/top-picks` | homepage "Top Picks" grid |
| GET | `/api/products/deals` | homepage "Deals of the Day" carousel |
| GET | `/api/cart` | current user's cart + computed totals |
| POST | `/api/cart/add` | `{ productId, quantity }` |
| PUT | `/api/cart/update` | `{ productId, delta }` — +1/-1 stepper |
| DELETE | `/api/cart/remove/{productId}` | |
| POST | `/api/cart/promo` | `{ code }` — try `WELCOME10` |
| DELETE | `/api/cart/clear` | |
| GET | `/api/wishlist` | |
| POST | `/api/wishlist/toggle/{productId}` | adds/removes, returns new state |
| GET | `/api/orders` | current user's order history |
| POST | `/api/orders/checkout` | shipping address + payment method → places order, clears cart |

## Design notes

- **Discount % is computed, not stored** (`Product.getDiscountPercent()`), so
  filtering/sorting by discount happens in the service layer after the DB query,
  same as the original frontend's client-side logic.
- **Cart promo state** is tracked in-memory per user in `CartService` for simplicity.
  For a multi-instance deployment, move this onto the `User` entity or a Redis cache.
- **Order numbers** are generated as `RM-XXXXXX`, matching the frontend's display format.
- **Payment is simulated**: card/UPI/COD are format-validated only (no real gateway
  integration) — swap `OrderService.validatePayment()` for a real processor when ready.
- **Guest checkout** creates a real (if disposable) `User` row with `role=GUEST`, so
  orders and carts work identically to registered accounts.

## Next steps if you extend this
- Wire the frontend's `fetch` calls to these endpoints (base URL + `Authorization` header).
- Replace `DataSeeder`'s random catalog generation with a real product import.
- Add refresh tokens / token blacklisting if you need logout-everywhere semantics.
- Add an admin role + endpoints for product/order management.
