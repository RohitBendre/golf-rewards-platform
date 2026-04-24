# Golf Rewards Platform

This project was built as a full-stack assignment project.

It is a subscription-based web platform where users can enter golf scores, join monthly reward draws, support charities, and manage their membership through a dashboard.

## Tech Stack

- React JS
- Vite
- Bootstrap
- Supabase
- React Router DOM

## Main Features

### User Side

- User signup and login
- Dashboard
- Monthly / Yearly subscription plans
- Enter latest golf scores
- Only latest 5 scores stored
- Charity selection with donation percentage
- Monthly draw participation
- View winnings
- Upload winner proof

### Admin Side

- Admin login access
- Run draw simulation
- Run official monthly draw
- View winners
- Approve / reject winners
- Mark payouts paid

## Project Logic

Users subscribe to the platform and enter their latest golf scores.

Every month, a draw is run using number matching logic. Users with matching scores can win rewards.

Part of the subscription amount also supports selected charities.

## Database

Supabase was used for:

- Authentication
- PostgreSQL Database
- Storage for winner proof uploads

## How to Run Project

```bash
npm install
npm run dev
```
