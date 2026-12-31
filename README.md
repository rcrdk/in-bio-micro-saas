# 🪪 ProjectInBio

Micro SaaS boilerplate for link-in-bio pages, built with **Next.js**, **Firebase** and **Stripe**. People sign in with Google, choose a link and get a public page with their projects, social media and custom links. The interface is in Brazilian Portuguese.

<img alt="Landing page where people choose their link, with a preview of a public page" src="https://github.com/rcrdk/in-bio-micro-saas/blob/main/public/app-preview.png?raw=true" />

## ✨ What you get

- **Public page:** avatar, bio, social media, custom links and projects, at `/in/your-link`.
- **Editing on the page itself:** the owner sees the same page, with edit buttons, total visits and clicks per project.
- **Free trial and plans:** the page is public during the trial. After that, it needs a monthly or an annual plan.
- **Landing pages:** a home page, a page to choose the link, and one page per social network for SEO.
- **Analytics:** Mixpanel on the server, plus Google Analytics and Tag Manager, only after cookie consent.

## 💳 Plans and payments

| Plan    | How it works                                                                                                             |
| ------- | ------------------------------------------------------------------------------------------------------------------------ |
| Trial   | Free, for a number of days that you set                                                                                  |
| Monthly | Stripe subscription. Stays active while Stripe retries a failed charge                                                   |
| Annual  | One-time payment by card or boleto, valid for 12 months. Can be renewed from 30 days before the end, without losing days |

```mermaid
sequenceDiagram
  actor Owner
  participant App
  participant Stripe
  Owner->>App: Chooses a plan
  App->>Stripe: Creates the checkout
  Owner->>Stripe: Pays
  Stripe->>App: Sends a signed webhook
  App->>App: Updates the plan and clears the page cache
```

## 🧠 Technical decisions

- **Stripe is the source of truth:** the [webhook](src/app/api/stripe/webhook/route.ts) reads the subscription from Stripe instead of trusting the event, because events can arrive out of order.
- **Safe to repeat:** if Stripe sends the same payment twice, the annual plan is extended only once.
- **Cache with Cache Components:** landing pages are prerendered, and Firestore reads are cached and cleared by tag when the data changes. Permissions and payments always read fresh data.
- **Only the server reaches the database:** Firestore and Storage rules block all direct access.
- **One page per person, one owner per link:** creation runs in a transaction, so two people cannot take the same link.
- **Images handled on upload:** they are resized and converted, and the old file is deleted only after the new one is saved.

## 🧪 Tests

78 tests cover the Stripe webhook, server actions, plan rules, validation schemas and image upload. GitHub Actions runs them on each push, with lint, type checks and a build.

## 🛠 Tech stack

![Next.js](https://img.shields.io/badge/-Next.js-05122A?style=flat&logo=next.js) ![React](https://img.shields.io/badge/-React-05122A?style=flat&logo=react) ![TypeScript](https://img.shields.io/badge/-TypeScript-05122A?style=flat&logo=typescript) ![Tailwind CSS](https://img.shields.io/badge/-Tailwind%20CSS-05122A?style=flat&logo=tailwindcss) ![Radix UI](https://img.shields.io/badge/-Radix%20UI-05122A?style=flat&logo=radixui) ![Auth.js](https://img.shields.io/badge/-Auth.js-05122A?style=flat&logo=data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMjAgMjAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTMuNzE4NzUgMy45Mjk3MkM1LjYyNzg5IDMuMzY3MzMgOC40NTU2OCAyLjUyNDExIDkuNjQ4MjggMi4xNjgxMkMxMC4wMTczIDIuMDU3OTcgMTAuNDA3NSAyLjA1NzExIDEwLjc3NzEgMi4xNjUzM0MxMS45MjYgMi41MDE3MyAxNC41OTg0IDMuMjg3ODMgMTYuNjY0OCAzLjkyMzQ5QzE3LjA4MjggNC4wNTIwOSAxNy4zNjc5IDQuNDQ1OTMgMTcuMzU3NSA0Ljg4MzE5QzE3LjExODggMTQuOTg2NyAxMi4wMTk2IDE3LjQxMDUgMTAuNTg0MiAxNy44OTM2QzEwLjMzODggMTcuOTc2MiAxMC4wODM3IDE3Ljk3NjQgOS44MzgwMiAxNy44OTQ1QzguMzk1NjcgMTcuNDEzNyAzLjI1NDIxIDE0Ljk5NTEgMy4wMDkwNyA0Ljg5NzE0QzIuOTk4MyA0LjQ1MzE3IDMuMjkyNzYgNC4wNTUyMSAzLjcxODc1IDMuOTI5NzJaIiBmaWxsPSIjRDlEOUQ5Ii8+PG1hc2sgaWQ9Im1hc2swXzE1Nl8yNTIiIHN0eWxlPSJtYXNrLXR5cGU6YWxwaGEiIG1hc2tVbml0cz0idXNlclNwYWNlT25Vc2UiIHg9IjMiIHk9IjIiIHdpZHRoPSIxNSIgaGVpZ2h0PSIxNiI+PHBhdGggZD0iTTMuNzE4NzUgMy45Mjk3MkM1LjYyNzg5IDMuMzY3MzMgOC40NTU2OCAyLjUyNDExIDkuNjQ4MjggMi4xNjgxMkMxMC4wMTczIDIuMDU3OTcgMTAuNDA3NSAyLjA1NzExIDEwLjc3NzEgMi4xNjUzM0MxMS45MjYgMi41MDE3MyAxNC41OTg0IDMuMjg3ODMgMTYuNjY0OCAzLjkyMzQ5QzE3LjA4MjggNC4wNTIwOSAxNy4zNjc5IDQuNDQ1OTMgMTcuMzU3NSA0Ljg4MzE5QzE3LjExODggMTQuOTg2NyAxMi4wMTk2IDE3LjQxMDUgMTAuNTg0MiAxNy44OTM2QzEwLjMzODggMTcuOTc2MiAxMC4wODM3IDE3Ljk3NjQgOS44MzgwMiAxNy44OTQ1QzguMzk1NjcgMTcuNDEzNyAzLjI1NDIxIDE0Ljk5NTEgMy4wMDkwNyA0Ljg5NzE0QzIuOTk4MyA0LjQ1MzE3IDMuMjkyNzYgNC4wNTUyMSAzLjcxODc1IDMuOTI5NzJaIiBmaWxsPSIjRDlEOUQ5Ii8+PC9tYXNrPjxnIG1hc2s9InVybCgjbWFzazBfMTU2XzI1MikiPjxwYXRoIGQ9Ik0xMC4yMTEyIDkuNzc0NjVMMTAuMDk4NiAxLjcxODMxTDE3LjgxNjkgMy44MDI4MkwxMC4yMTEyIDkuNzc0NjVaIiBmaWxsPSJ1cmwoI3BhaW50MF9saW5lYXJfMTU2XzI1MikiLz48cGF0aCBkPSJNMTAuMjExMyA5Ljc3NDY1VjJMMi44MzA5OCAzLjk3MTgzTDEuODE2ODkgOC43NjA1Nkw1LjAyODE2IDEzLjc3NDZMMTAuMjExMyA5Ljc3NDY1WiIgZmlsbD0idXJsKCNwYWludDFfbGluZWFyXzE1Nl8yNTIpIi8+PHBhdGggZD0iTTE3LjU5MTUgMy45NzE4M0w0LjkxNTQ3IDEzLjc3NDZWMTguMjI1NEgxNy40MjI1TDE3LjU5MTUgMy45NzE4M1oiIGZpbGw9InVybCgjcGFpbnQyX2xpbmVhcl8xNTZfMjUyKSIvPjwvZz48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9InBhaW50MF9saW5lYXJfMTU2XzI1MiIgeDE9IjEwLjIxMTIiIHkxPSIyIiB4Mj0iMTUuNjE5NyIgeTI9IjUuNTQ5MyIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIHN0b3AtY29sb3I9IiMxOUFBRTgiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiMxRUE1RjEiLz48L2xpbmVhckdyYWRpZW50PjxsaW5lYXJHcmFkaWVudCBpZD0icGFpbnQxX2xpbmVhcl8xNTZfMjUyIiB4MT0iMy4wNTYzMyIgeTE9IjQuMTQwODUiIHgyPSIxMC4yMTEzIiB5Mj0iOS42NjE5NyIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIHN0b3AtY29sb3I9IiMyQkUyQjgiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiMxOUI5RTMiLz48L2xpbmVhckdyYWRpZW50PjxsaW5lYXJHcmFkaWVudCBpZD0icGFpbnQyX2xpbmVhcl8xNTZfMjUyIiB4MT0iMTcuMzA5OCIgeTE9IjQuMDI4MTciIHgyPSI3Ljk1NzcyIiB5Mj0iMTYuOTg1OSIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIHN0b3AtY29sb3I9IiM5MjVDREYiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNDQzQyRTUiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48L3N2Zz4=) ![Firebase](https://img.shields.io/badge/-Firebase-05122A?style=flat&logo=firebase) ![Stripe](https://img.shields.io/badge/-Stripe-05122A?style=flat&logo=stripe) ![Resend](https://img.shields.io/badge/-Resend-05122A?style=flat&logo=resend) ![Mixpanel](https://img.shields.io/badge/-Mixpanel-05122A?style=flat&logo=mixpanel) ![Zod](https://img.shields.io/badge/-Zod-05122A?style=flat&logo=zod) ![Vitest](https://img.shields.io/badge/-Vitest-05122A?style=flat&logo=vitest) ![Vercel](https://img.shields.io/badge/-Vercel-05122A?style=flat&logo=vercel)

## ⚙️ Get started

You need Node.js 22, pnpm, and accounts on Google Cloud, Firebase, Stripe and Resend.

```bash
pnpm install
cp .env.example .env # fill it in with the setup guide
pnpm dev
```

The [setup guide](docs/setup.md) explains how to get each value of the `.env` file and how to receive Stripe events. Then open http://localhost:3000.

<details>
<summary>Run the checks</summary>

```bash
pnpm format:check
pnpm lint
pnpm test:ts  # types
pnpm test:run # tests
```

</details>

## 📄 License and credits

It started as a project from a [Rocketseat](https://www.rocketseat.com.br/) course, which also provided the [design](https://www.figma.com/community/file/1456727135365574424).

The source code is under the [MIT License](LICENSE). The UI design belongs to Rocketseat and is not included. The agent-kit files in `.claude/` keep the licenses listed in [their credits](.claude/skills/rcrdk-licenses.md).
