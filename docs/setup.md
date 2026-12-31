# Setup guide

How to get each value of the `.env` file. Start by copying the example:

```bash
cp .env.example .env
```

## App

| Variable                   | Value                                                                       |
| -------------------------- | --------------------------------------------------------------------------- |
| `NEXT_PUBLIC_APP_URL`      | Address of the app: `http://localhost:3000`, or your domain with `https://` |
| `NEXT_PUBLIC_TRIAL_DAYS`   | Days of free trial for a new page                                           |
| `NEXT_PUBLIC_MAX_PROJECTS` | Maximum number of projects per page                                         |
| `AUTH_SECRET`              | A random UUID, used by Auth.js. `uuidgen` prints one                        |

## Google sign-in

1. Create or choose a project in the [Google Cloud console](https://console.cloud.google.com/apis).
2. Set up the [OAuth consent screen](https://console.cloud.google.com/apis/credentials/consent). In the authorized domains, add your own domain, or `vercel.app` if you use a Vercel address.
3. Create an OAuth client in [Credentials](https://console.cloud.google.com/apis/credentials), with these addresses:
   - **Authorized JavaScript origins:** `http://localhost:3000` and `https://<YOUR_DOMAIN>`
   - **Authorized redirect URIs:** `http://localhost:3000/api/auth/callback/google` and `https://<YOUR_DOMAIN>/api/auth/callback/google`
4. Copy the client ID to `AUTH_GOOGLE_ID` and the client secret to `AUTH_GOOGLE_SECRET`.

## Firebase

1. Create or choose a project in the [Firebase console](https://console.firebase.google.com).
2. Turn on Firestore and Storage. Storage needs a Google billing account.
3. In **Project settings > Service accounts**, generate a private key. From the downloaded JSON file, copy:
   - `project_id` to `FIREBASE_PROJECT_ID`
   - `private_key` to `FIREBASE_PRIVATE_KEY`
   - `client_email` to `FIREBASE_CLIENT_EMAIL`
4. Copy the bucket address from Storage to `FIREBASE_STORAGE_BUCKET`, without `gs://`. It looks like `my-project.firebasestorage.app`.
5. Publish [firestore.rules](../firestore.rules) and [storage.rules](../storage.rules) in the **Rules** tab of each service. They block direct access.

> [!WARNING]
> Do not skip the last step. A database created in test mode is open to anyone until you publish the rules.

## Stripe

1. Create an account in [Stripe](https://dashboard.stripe.com/) and turn on test mode.
2. Create a product with two prices. Copy the ID of the monthly recurring price to `STRIPE_SUBSCRIPTION_PRICE_ID`, and the ID of the one-time price to `STRIPE_PAYMENT_PRICE_ID`.
3. Activate the customer portal in **Settings > Billing > Customer portal**.
4. In **Developers > API keys**, copy the publishable key to `NEXT_PUBLIC_STRIPE_PUBLIC_KEY` and the secret key to `STRIPE_SECRET_KEY`.

### Events on your machine

1. Install the [Stripe CLI](https://docs.stripe.com/stripe-cli#install) and run `stripe login`.
2. Forward the events to the app:

   ```bash
   stripe listen --forward-to localhost:3000/api/stripe/webhook
   ```

3. Copy the secret that the command prints to `STRIPE_WEBHOOK_SECRET`.

### Events in production

1. In **Developers > Webhooks**, add the endpoint `https://<YOUR_DOMAIN>/api/stripe/webhook` with these events:
   - `checkout.session.completed`
   - `checkout.session.async_payment_succeeded`
   - `customer.subscription.updated`
   - `customer.subscription.deleted`
2. Copy the signing secret of the endpoint to `STRIPE_WEBHOOK_SECRET`.

## E-mail

[Resend](https://resend.com) sends the boleto to the customer. Set `RESEND_SECRET_KEY` to your API key and `RESEND_FROM_EMAIL` to the sender. The domain of the sender must be [verified](https://resend.com/domains).

## Analytics (optional)

| Variable                         | What it does                                                                                                                                         |
| -------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `MIXPANEL_SECRET`                | Tracks on the server: `page_view`, `page_create_intend`, `page_created` and `checkout_created`                                                       |
| `NEXT_PUBLIC_GOOGLE_ANALYTICS`   | Google Analytics ID, for tracking in the browser                                                                                                     |
| `NEXT_PUBLIC_GOOGLE_TAG_MANAGER` | Tag Manager ID. Events ready to use: `cta_home_clicks`, `create_page_intention`, `create_page_effective`, `click_to_upgrade` and `click_to_checkout` |
