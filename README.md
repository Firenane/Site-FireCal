# FireCal (Next.js + Firebase + Stripe)

Plateforme complète FireCal : landing marketing FR, auth Firebase, abonnement Stripe, tracking coach->clients, dashboard admin, webhooks idempotents.

## Stack
- Next.js App Router + TypeScript + TailwindCSS
- Firebase Auth (email/password)
- Firestore (users, coaches, referrals)
- Firebase Admin (API sécurisées)
- Stripe Checkout + Billing Portal + Webhooks
- Zod + React Hook Form

## Arborescence
- `app/` pages publiques, compte, admin et API route handlers.
- `components/` UI réutilisable (glass, navbar, flame loader).
- `lib/` intégrations Firebase/Stripe/auth/zod/pricing.
- `scripts/seedCoaches.ts` seed coaches.
- `scripts/exportLandingStatic.mjs` export statique landing.
- `firestore.rules` règles de sécurité.

## Setup local
1. Installer deps: `npm install`
2. Copier `.env.example` vers `.env.local` et renseigner les clés.
3. Démarrer: `npm run dev`

## Configuration Firebase
1. Créer un projet Firebase.
2. Activer Auth Email/Password.
3. Créer Firestore en mode production.
4. Créer un compte service Admin SDK et renseigner:
   - `FIREBASE_PROJECT_ID`
   - `FIREBASE_CLIENT_EMAIL`
   - `FIREBASE_PRIVATE_KEY`
5. Déployer les règles de `firestore.rules`.

## Schéma Firestore attendu
### `users/{uid}`
`email, createdAt, stripeCustomerId, stripeSubscriptionId, subscriptionStatus, currentPlan, isPremium, coachId, coachRefCode, promoApplied, lastPaymentAt`

### `coaches/{coachId}`
`displayName, refCode (unique), promoEnabled, createdAt`

### `referrals/{referralId}`
`uid, email, coachId, coachRefCode, planSelected, promoApplied, stripeCheckoutSessionId, stripeSubscriptionId, amount, currency, createdAt, paidAt, status`

## Setup Stripe
1. Créer 6 prices (EUR) pour les abonnements:
   - Mensuel plein/promo (9.99 / 8.99)
   - 6 mois plein/promo (49.99 / 39.99)
   - Annuel plein/promo (89.99 / 74.99)
2. Renseigner les 6 IDs dans `.env.local`.
3. Configurer webhook Stripe vers `/api/stripe/webhook` avec événements:
   - `checkout.session.completed`
   - `customer.subscription.updated`
   - `customer.subscription.deleted`
4. Renseigner `STRIPE_WEBHOOK_SECRET`.

## Flux checkout
- `/pricing` -> sélection plan + code.
- `POST /api/code/validate` détecte promo ou code coach.
- `POST /api/checkout/create-session` choisit Price ID exact + injecte metadata obligatoire:
  `uid, email, planSelected, promoApplied, coachId, coachRefCode`.
- Checkout Stripe.
- Webhook met à jour `users` + `referrals` (idempotent via doc ID = session ID).

## Admin
- Admin unique `athos0953@gmail.com`
- `/admin` protégé (vérif token + email côté serveur)
- Export CSV via `/api/admin/export`

## Mode demo (sans clés)
- Si Stripe absent, checkout/portal renvoient `Stripe non configuré`.
- UI reste fonctionnelle pour la navigation/design.

## Scripts
- `npm run dev`
- `npm run build`
- `npm run lint`
- `npm run seed:coaches`
- `npm run export:landing`

## Déploiement Vercel
1. Push repo Git.
2. Import dans Vercel.
3. Ajouter variables d’environnement (Firebase + Stripe).
4. Définir `NEXT_PUBLIC_BASE_URL` sur domaine prod.
5. Mettre à jour URL webhook Stripe (`https://votre-domaine/api/stripe/webhook`).
