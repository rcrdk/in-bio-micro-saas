# 🪪 ProjectInBio Micro SaaS

ProjectInBio serves as a micro SaaS boilerplate, in this case users can create their own shareble page to use on social media such as Linkedin, GitHub, Instagram and others. This app was developed during my studies about micro SaaS app at [Rocketseat](https://www.rocketseat.com.br/).

<img alt="ProjectInBio Micro SaaS App Preview" src="https://github.com/rcrdk/in-bio-micro-saas/blob/main/public/app-preview.png?raw=true" />

## 📋 Features

**Public Pages:**

- **Home:** The main landing page showcasing the product, including a hero section, video presentation, pricing details, and FAQs.
- **Create Your Page:** A secondary landing page similar to the home page but featuring an input field for users to enter a custom slug. Submitting the form directs them to social login to proceed.
- **Resources:** A landing page optimized for programmatic SEO, targeting specific social networks to promote the service.
- **Pages:** Public profile pages created by users, displaying their avatar, name, introduction, social media links, and custom links. Users can also showcase their projects.

**Private Pages:**

- **Create Now:** After social login, users complete their profile setup by entering a unique slug.
- **Profile:** A private version of the public profile with additional features, including edit buttons for all data, page visit analytics, and project click insights. If the user is in the trial period, a top bar prompts them to upgrade.
- **Upgrade:** If the trial period expires and the user has no active payment or subscription, this page is displayed to select a plan via Stripe. Only the owner can open it.

**Plans:**

- **Monthly:** a Stripe subscription. The page stays active while the subscription is active or Stripe is retrying a charge.
- **Annual:** a one-time payment, by card or boleto, that lasts 12 months and does not renew. The owner can renew it from 30 days before the end, without losing the remaining days.

---

**Development:**

- **Next.js 16 & React 19:** uses the App Router with Server Components for improved performance. Uses Cache Components: marketing pages are prerendered, and Firestore reads are cached with `use cache: remote`.
- **Mixpanel Analytics:** tracks user interactions on the server side and provides custom reports on app activity.
- **Google Tag Manager & Google Analytics:** enables custom tracking tags and client-side interaction tracking for detailed analytics.
- **Stripe:** handles subscriptions and one-time payments, leveraging webhooks to monitor payment events.
- **Firebase:** utilizes Firestore for data persistence and Storage for file management.

## ⚙️ Tech Stack and tools

<img alt="PNPM" src="https://img.shields.io/badge/-PNPM-05122A?style=flat&logo=pnpm" />&nbsp;
<img alt="React" src="https://img.shields.io/badge/-React-05122A?style=flat&logo=react" />&nbsp;
<img alt="Next.js" src="https://img.shields.io/badge/-Next.js%2015%20with%20App%20Router-05122A?style=flat&logo=next.js" />&nbsp;
<img alt="Typescript" src="https://img.shields.io/badge/-Typescript-05122A?style=flat&logo=typescript" />&nbsp;
<img alt="Auth.js" src="https://img.shields.io/badge/-Auth.js-05122A?style=flat&logo=data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMjAgMjAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTMuNzE4NzUgMy45Mjk3MkM1LjYyNzg5IDMuMzY3MzMgOC40NTU2OCAyLjUyNDExIDkuNjQ4MjggMi4xNjgxMkMxMC4wMTczIDIuMDU3OTcgMTAuNDA3NSAyLjA1NzExIDEwLjc3NzEgMi4xNjUzM0MxMS45MjYgMi41MDE3MyAxNC41OTg0IDMuMjg3ODMgMTYuNjY0OCAzLjkyMzQ5QzE3LjA4MjggNC4wNTIwOSAxNy4zNjc5IDQuNDQ1OTMgMTcuMzU3NSA0Ljg4MzE5QzE3LjExODggMTQuOTg2NyAxMi4wMTk2IDE3LjQxMDUgMTAuNTg0MiAxNy44OTM2QzEwLjMzODggMTcuOTc2MiAxMC4wODM3IDE3Ljk3NjQgOS44MzgwMiAxNy44OTQ1QzguMzk1NjcgMTcuNDEzNyAzLjI1NDIxIDE0Ljk5NTEgMy4wMDkwNyA0Ljg5NzE0QzIuOTk4MyA0LjQ1MzE3IDMuMjkyNzYgNC4wNTUyMSAzLjcxODc1IDMuOTI5NzJaIiBmaWxsPSIjRDlEOUQ5Ii8+PG1hc2sgaWQ9Im1hc2swXzE1Nl8yNTIiIHN0eWxlPSJtYXNrLXR5cGU6YWxwaGEiIG1hc2tVbml0cz0idXNlclNwYWNlT25Vc2UiIHg9IjMiIHk9IjIiIHdpZHRoPSIxNSIgaGVpZ2h0PSIxNiI+PHBhdGggZD0iTTMuNzE4NzUgMy45Mjk3MkM1LjYyNzg5IDMuMzY3MzMgOC40NTU2OCAyLjUyNDExIDkuNjQ4MjggMi4xNjgxMkMxMC4wMTczIDIuMDU3OTcgMTAuNDA3NSAyLjA1NzExIDEwLjc3NzEgMi4xNjUzM0MxMS45MjYgMi41MDE3MyAxNC41OTg0IDMuMjg3ODMgMTYuNjY0OCAzLjkyMzQ5QzE3LjA4MjggNC4wNTIwOSAxNy4zNjc5IDQuNDQ1OTMgMTcuMzU3NSA0Ljg4MzE5QzE3LjExODggMTQuOTg2NyAxMi4wMTk2IDE3LjQxMDUgMTAuNTg0MiAxNy44OTM2QzEwLjMzODggMTcuOTc2MiAxMC4wODM3IDE3Ljk3NjQgOS44MzgwMiAxNy44OTQ1QzguMzk1NjcgMTcuNDEzNyAzLjI1NDIxIDE0Ljk5NTEgMy4wMDkwNyA0Ljg5NzE0QzIuOTk4MyA0LjQ1MzE3IDMuMjkyNzYgNC4wNTUyMSAzLjcxODc1IDMuOTI5NzJaIiBmaWxsPSIjRDlEOUQ5Ii8+PC9tYXNrPjxnIG1hc2s9InVybCgjbWFzazBfMTU2XzI1MikiPjxwYXRoIGQ9Ik0xMC4yMTEyIDkuNzc0NjVMMTAuMDk4NiAxLjcxODMxTDE3LjgxNjkgMy44MDI4MkwxMC4yMTEyIDkuNzc0NjVaIiBmaWxsPSJ1cmwoI3BhaW50MF9saW5lYXJfMTU2XzI1MikiLz48cGF0aCBkPSJNMTAuMjExMyA5Ljc3NDY1VjJMMi44MzA5OCAzLjk3MTgzTDEuODE2ODkgOC43NjA1Nkw1LjAyODE2IDEzLjc3NDZMMTAuMjExMyA5Ljc3NDY1WiIgZmlsbD0idXJsKCNwYWludDFfbGluZWFyXzE1Nl8yNTIpIi8+PHBhdGggZD0iTTE3LjU5MTUgMy45NzE4M0w0LjkxNTQ3IDEzLjc3NDZWMTguMjI1NEgxNy40MjI1TDE3LjU5MTUgMy45NzE4M1oiIGZpbGw9InVybCgjcGFpbnQyX2xpbmVhcl8xNTZfMjUyKSIvPjwvZz48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9InBhaW50MF9saW5lYXJfMTU2XzI1MiIgeDE9IjEwLjIxMTIiIHkxPSIyIiB4Mj0iMTUuNjE5NyIgeTI9IjUuNTQ5MyIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIHN0b3AtY29sb3I9IiMxOUFBRTgiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiMxRUE1RjEiLz48L2xpbmVhckdyYWRpZW50PjxsaW5lYXJHcmFkaWVudCBpZD0icGFpbnQxX2xpbmVhcl8xNTZfMjUyIiB4MT0iMy4wNTYzMyIgeTE9IjQuMTQwODUiIHgyPSIxMC4yMTEzIiB5Mj0iOS42NjE5NyIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIHN0b3AtY29sb3I9IiMyQkUyQjgiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiMxOUI5RTMiLz48L2xpbmVhckdyYWRpZW50PjxsaW5lYXJHcmFkaWVudCBpZD0icGFpbnQyX2xpbmVhcl8xNTZfMjUyIiB4MT0iMTcuMzA5OCIgeTE9IjQuMDI4MTciIHgyPSI3Ljk1NzcyIiB5Mj0iMTYuOTg1OSIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIHN0b3AtY29sb3I9IiM5MjVDREYiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNDQzQyRTUiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48L3N2Zz4=" />&nbsp;
<img alt="Google OAuth" src="https://img.shields.io/badge/-Google%20OAuth-05122A?style=flat&logo=google" />&nbsp;
<img alt="T3 Env" src="https://img.shields.io/badge/-T3%20Env-05122A?style=flat&logo=data:image/svg+xml;base64,PHN2ZyB2ZXJzaW9uPSIxLjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgd2lkdGg9IjM0MS4zMzMiIGhlaWdodD0iMzQxLjMzMyIgdmlld0JveD0iMCAwIDI1NiAyNTYiPiAgICA8ZyBmaWxsPSIjZmZmIj4gICAgICAgIDxwYXRoIGQ9Ik0wIDQydjEyaDE2NS42bDExLjMtMTIgMTEuMi0xMkgwdjEyek0xOTcuNSA1NS4yYy0xMi4xIDEyLjMtMjkuMSAyOS41LTM3LjggMzguNGwtMTUuOSAxNi4xIDkuMiA3LjggOS4zIDcuOSAxMC4xLTEwLjVjNS41LTUuNyAyNS43LTI2LjUgNDQuOS00Ni4yTDI1Mi4yIDMzaC0zMi43bC0yMiAyMi4yek02My4yIDE0Ny4ybC4zIDczLjMgMTEuOC4zIDExLjcuM1Y3NEg2M2wuMiA3My4yek0yMDkuNyAxMDguN2wtOC43IDguOCA2LjYgMy40YzEyLjkgNi43IDIxLjIgMTggMjMuNiAzMiAzLjEgMTgtNyAzNy0yNC4yIDQ1LjQtNi4xIDMtNy4xIDMuMi0xNy41IDMuMi0xMy43LS4xLTE5LjgtMi4yLTI4LjItOS44LTcuMi02LjYtMTAuNS0xMS45LTEzLjktMjJsLTIuNi03LjktOS40IDkuM2MtNS4yIDUuMi05LjQgOS45LTkuNCAxMC41IDAgMy40IDcuOCAxNi4xIDE0LjEgMjIuOCAxMi45IDEzLjggMjcuMiAyMC41IDQ1LjUgMjEuNCAyNy40IDEuMyA1MS43LTEzIDYzLjQtMzcuMyAxMi4xLTI1IDcuNy01My44LTExLjItNzQtNS4yLTUuNi0xNi43LTE0LjUtMTguNy0xNC41LS4zIDAtNC42IDMuOS05LjQgOC43eiIvPiAgICA8L2c+PC9zdmc+" />&nbsp;
<img alt="Zod" src="https://img.shields.io/badge/-Zod-05122A?style=flat&logo=zod" />&nbsp;
<img alt="Firebase Firestore Database" src="https://img.shields.io/badge/-Firebase-05122A?style=flat&logo=firebase" />&nbsp;
<img alt="Firebase Storage" src="https://img.shields.io/badge/-Firebase%20Storage-05122A?style=flat&logo=firebase" />&nbsp;
<img alt="TailwindCSS" src="https://img.shields.io/badge/TailwindCSS-05122A?style=flat&logo=tailwind-css" />&nbsp;
<img alt="ESLint" src="https://img.shields.io/badge/-ESLint-05122A?style=flat&logo=eslint" />&nbsp;
<img alt="Prettier" src="https://img.shields.io/badge/-Prettier-05122A?style=flat&logo=prettier" />&nbsp;
<img alt="Vercel" src="https://img.shields.io/badge/-Vercel-05122A?style=flat&logo=vercel" />&nbsp;
<img alt="Stripe" src="https://img.shields.io/badge/-Stripe-05122A?style=flat&logo=stripe" />&nbsp;
<img alt="Resend" src="https://img.shields.io/badge/-Resend-05122A?style=flat&logo=resend" />&nbsp;
<img alt="Google Analytics" src="https://img.shields.io/badge/-Google%20Analytics-05122A?style=flat&logo=googleanalytics" />&nbsp;
<img alt="Mixpanel" src="https://img.shields.io/badge/-Mixpanel-05122A?style=flat&logo=mixpanel" />&nbsp;

## 🔮 Usage

### Setup External Providers

<details>
	<summary style="font-weight:bold;">1️⃣ Stripe</summary>

1.  [Create and setup](https://dashboard.stripe.com/) your account.
2.  Set test mode on.
3.  Create a product with two prices: a recurring by month and a one-off (charge a one-time fee).
4.  Copy both prices ids and paste on env: recurring on `STRIPE_SUBSCRIPTION_PRICE_ID` and one-off on `STRIPE_PAYMENT_PRICE_ID`.
5.  Access `Settings / Billing / Customer Portal` and activate this resource.
6.  Access `Developers / API Keys` and copy both publishable and secret key and paste it respectively on `NEXT_PUBLIC_STRIPE_PUBLIC_KEY` and `STRIPE_SECRET_KEY` env variables.
7.  To get started with listening events, check out the below section [Listen to Stripe events](#listen-to-stripe-events)
</details>

---

<details>
	<summary style="font-weight:bold;">2️⃣ Google Cloud API and Services (Auth)</summary>
  
   1. Create or use an existent [project](https://console.cloud.google.com/apis)
   2. Setup the [OAuth consent screen](https://console.cloud.google.com/apis/credentials/consent): on authorized domains, add a domain that you own or use vercel.com in case you are deploying and using their domain.
   3. Setup the OAuth Client on [Credentials](https://console.cloud.google.com/apis/credentials). 
      1. Authorized JavaScript Origins: `http://localhost:3000` and `https://<YOUR_DOMAIN>`.
      2. Authorized Redirect URIs: `http://localhost:3000/api/auth/callback/google` and `https://<YOUR_DOMAIN>/api/auth/callback/google`
   4. Copy both Client ID and Client Secret and paste it respectively on `AUTH_GOOGLE_ID`  and `AUTH_GOOGLE_SECRET` env variables.
</details>

---

<details>
	<summary style="font-weight:bold;">3️⃣ Firebase Firestore Database and Storage</summary>
  
   1. Create or use a existent [project](https://console.firebase.google.com)
   2. Setup Firebase Database and Storage, this last one needs a Google Billing account attached.
   3. Access `Project Settings / Service Accounts` and generate a private key. A JSON file will be downloaded.
      1. Copy the value of `project_id` to `FIREBASE_PROJECT_ID` env variable
      2. Copy the value of `private_key` to `FIREBASE_PRIVATE_KEY` env variable
      3. Copy the value of `client_email` to `FIREBASE_CLIENT_EMAIL` env variable
   4. Access the Storage section and copy the bucket base url, something like `gs://in-bio-micro-saas.firebasestorage.app` and paste on `FIREBASE_STORAGE_BUCKET` env variable without `gs://`
   5. Publish [firestore.rules](firestore.rules) and [storage.rules](storage.rules) on the `Rules` tab of each service. They block direct access. Without them, a database created in test mode is open to anyone.
</details>

---

<details>
	<summary style="font-weight:bold;">4️⃣ Google Analytics, Google Tag Manager and Mixpanel Analytics</summary>
  
   1. `NEXT_PUBLIC_GOOGLE_TAG_MANAGER`: used to create custom tags for tracking along with Google Analytics. Theses tags are ready to be configured: `cta_home_clicks`, `create_page_effective`, `create_page_intention`, `click_to_upgrade` and `click_to_checkout`.
   2. `NEXT_PUBLIC_GOOGLE_ANALYTICS`: used for tracking interactions on client side.
   3. `MIXPANEL_SECRET`: used for tracking interactions with these events on server side: `page_view`, `page_create_intend`, `page_created` and `checkout_created`.
</details>

---

<details>
	<summary style="font-weight:bold;">5️⃣ Misc env</summary>
  
   1. `NEXT_PUBLIC_APP_URL`: define your base domain, with `https://`, or simply `http://localhost:3000`
   2. `NEXT_PUBLIC_TRIAL_DAYS`: define the number of days that new users can get free access.
   3. `NEXT_PUBLIC_MAX_PROJECTS`: define amax number of projects per page.
   4. `AUTH_SECRET` define a random UUID used on Auth.js.
   5. `RESEND_SECRET_KEY` and `RESEND_FROM_EMAIL`: API key and sender used to e-mail the boleto. The sender's domain must be verified on [Resend](https://resend.com/domains).
</details>

---

### Listen to Stripe events

<details>
	<summary style="font-weight:bold;">1️⃣ Localhost</summary>

1.  Install [Stripe CLI](https://docs.stripe.com/stripe-cli#install).
2.  Sign in with your account and follow th steps: `stripe login`
3.  Forward events to webhook: `stripe listen --forward-to localhost:3000/api/stripe/webhook`
4.  After running the last command, you will receive on terminal a webhook secret key that you can paste on `STRIPE_WEBHOOK_SECRET` env variable.
</details>

---

<details>
	<summary style="font-weight:bold;">2️⃣ Production</summary>

1.  Access `Developers / Webhooks`
2.  Add an endpoint `https://<YOUR_DOMAIN>/api/stripe/webhook` and listen to these four events:

- customer.subscription.updated
- checkout.session.completed
- checkout.session.async_payment_succeeded
- customer.subscription.deleted

3.  Set `STRIPE_WEBHOOK_SECRET` env with 'Signing secret' on endpoint details page.
</details>

---

### Checks

```bash
pnpm format:check
pnpm lint
pnpm test:ts   # Types
pnpm test:run  # Tests
```

The same checks and a build run on GitHub Actions for each pull request.

---

## 🎨 Figma

The UI design was provided by Rocketseat, [check it out](https://www.figma.com/community/file/1456727135365574424).

---

## 📄 License

The source code is under the [MIT License](LICENSE). The UI design belongs to Rocketseat and is not included. The agent-kit files in `.claude/` keep the licenses listed in [their credits](.claude/skills/rcrdk-licenses.md).
