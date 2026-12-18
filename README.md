# PulseAI Client

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=next.js&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Chart.js](https://img.shields.io/badge/Chart.js-4-FF6384?logo=chartdotjs&logoColor=white)

Web client for **PulseAI**, a customer feedback analytics platform. It turns raw customer reviews into something a team can act on: a dashboard with sentiment and category breakdowns, a searchable feed of every classified review, a form for submitting new feedback, and a chatbot that answers questions about the data in plain language.

The API lives in [PulseAI_Server](https://github.com/ShreyaDhaytonde2309/PulseAI_Server).

## Contents

- [Overview](#overview)
- [Features](#features)
- [Screens](#screens)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Configuration](#configuration)
- [How it works](#how-it-works)
- [Project structure](#project-structure)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing)

## Overview

Customer feedback arrives as free text in many shapes. PulseAI classifies each review by category, sentiment and theme on the server, and this client is the window onto that data:

- **See the big picture** on the dashboard.
- **Dig into details** in the explorer.
- **Add feedback** from the upload page.
- **Ask questions** like "which category got the most complaints last month?" in the chatbot.

## Features

**Dashboard**
- Stat cards for total feedback, positive, negative and neutral counts, top category and top theme
- Sentiment doughnut chart plus bar charts for category and for recurring themes
- Date range filter with clear validation: both dates required, valid format, no future dates, start before end
- AI-written executive summary, with a friendly message when it is temporarily unavailable

**Feedback explorer**
- Debounced text search across review text
- Category and sentiment filters
- Paginated table with category, sentiment and theme for every entry
- Click a row to read the full review in a modal

**Upload query**
- Submit a customer review, up to 5000 characters
- Instant confirmation, because the server queues the review and classifies it in the next processing run

**Chatbot**
- Ask natural-language questions about the feedback data
- Handles analytics questions, semantic questions and small talk, with the work done by the server
- Message thread with a "Thinking..." indicator and an error alert if a request fails

## Screens

| Route | Description |
|---|---|
| `/` | Dashboard |
| `/explorer` | Feedback explorer |
| `/upload` | Upload query |
| `/chatbot` | Chatbot |

A sticky gradient navigation bar links all four and highlights the current page.

## Tech stack

| Area | Technology |
|---|---|
| Framework | Next.js 16 (App Router, Turbopack), React 19 |
| Language | TypeScript |
| UI | HeroUI 3, Tailwind CSS 4 |
| Charts | Chart.js 4 with react-chartjs-2 |
| Data fetching and caching | TanStack Query 5 |
| Linting | ESLint with the Next.js core-web-vitals and TypeScript rules |

## Getting started

### Prerequisites

- Node.js 20.9 or newer
- The [PulseAI server](https://github.com/ShreyaDhaytonde2309/PulseAI_Server) running locally, with its database set up and reviews processed

### Install and run

```bash
git clone https://github.com/ShreyaDhaytonde2309/PulseAI_Client.git
cd PulseAI_Client
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Try it end to end

1. Open **Upload Query** and submit a few reviews.
2. On the server, process the queue with `curl -X POST http://localhost:8000/feedback/process-pending`, or wait for the scheduled job.
3. Open the **Dashboard** to see the numbers and the AI summary.
4. Open **Feedback Explorer** to search and filter the classified reviews.
5. Open **Chatbot** and ask something like "What are customers saying about delivery?"

### Production build

```bash
npm run build
npm start
```

## Configuration

| Variable | Required | Description |
|---|---|---|
| `NEXT_PUBLIC_API_URL` | yes | Base URL of the API, for example `http://localhost:8000` |

Set it in `.env.local` for development. For a production build, set it before running `npm run build`, because `NEXT_PUBLIC_` values are baked in at build time. The server must allow this app's origin in its CORS settings.

### Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm start` | Serve the production build |
| `npm run lint` | Run ESLint |

## How it works

**API layer.** Each server endpoint has a small typed function in `app/api`: submit a review, list feedback with filters, load the dashboard summary and ask the chatbot. They all read the base URL from one constant, and they turn failed responses into readable error messages.

**Data fetching.** TanStack Query handles loading and error states for the dashboard and the explorer. Query keys include the filters and the page, so changing a filter fetches the right slice.

**Filters.** The explorer waits half a second after typing before it calls the server, and resets to the first page whenever the search or a filter changes. The dashboard validates its date range in the browser before sending anything.

**Charts.** `app/lib/chartjs-setup.ts` registers only the Chart.js pieces the app uses. The charts share one colour palette from `app/constants/chart.ts`, and each sentiment has a fixed colour so it looks the same in charts and chips.

**Chatbot.** The server returns the answer as plain text, so the page renders it directly in a message bubble. The conversation lives in component state, so refreshing the page starts a new one.

## Project structure

```
app/
├── page.tsx             Dashboard
├── explorer/            Feedback explorer
├── upload/              Upload query form
├── chatbot/             Chatbot
├── api/                 Typed fetch functions for feedback, dashboard and chat
├── components/          Navbar, BarChart, SentimentDoughnut
├── constants/           Site config, routes, categories, sentiments, chart and UI constants
├── lib/                 Chart.js setup
├── types/               Shared TypeScript types
├── layout.tsx           Root layout with the navbar
├── providers.tsx        TanStack Query provider
└── globals.css          Tailwind and HeroUI styles
```

## Troubleshooting

| Problem | Fix |
|---|---|
| Requests go to `undefined/...` | Set `NEXT_PUBLIC_API_URL` in `.env.local` and restart the dev server |
| "Could not load" messages on every page | The server is not running or is on a different port. Check the URL in `.env.local` |
| CORS error in the browser console | Add this app's origin to `allow_origins` in the server's `app/main.py` |
| The dashboard shows zeros after submitting reviews | Reviews are classified when the server's job runs. Trigger it with `POST /feedback/process-pending` |
| Date filter will not apply | Both dates are required, they cannot be in the future, and the start cannot be after the end |
| `npm run build` fails to download fonts | The build fetches the Geist fonts from Google Fonts, so it needs internet access |
| Changed `NEXT_PUBLIC_API_URL` but nothing happened | Restart `npm run dev`, or rebuild for production |

## Contributing

Work happens on short-lived branches named `feature/<area>` or `docs/<topic>` and lands on `main` through pull requests. Run `npm run lint` and `npm run build` before opening one.
