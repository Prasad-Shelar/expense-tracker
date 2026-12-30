# Expense Tracker

React app with a demo login, dashboard, charts, budget, split expenses, dark mode and CSV export. Data is stored in your browser.

    npm install
    npm run dev


# 💰 SpendWise: Expense Tracker

A React app to track daily spending, set a monthly budget and split bills with friends.


**Live demo:** [https://expense-trackerr-zeta.vercel.app/]

![Dashboard](screenshot.png)

## Features
- Sign up, log in and log out (demo login)
- Add, edit and delete expenses
- Dashboard with monthly and all-time totals
- Pie chart by category and bar chart of recent spending days
- Monthly budget with a progress bar
- Split a bill equally and track who has paid
- Search, category filter and CSV export
- Dark mode

## Tech stack
- React
- Vite
- Recharts
- CSS
- Browser localStorage

## Getting started
You need [Node.js](https://nodejs.org) installed.

```bash
git clone https://github.com/Prasad-Shelar/expense-tracker.git
cd expense-tracker
npm install
npm run dev
```

Open the link shown in the terminal.

## Project structure
```
src/
  App.jsx              Shows login or dashboard
  storage.js           localStorage helpers and shared values
  components/
    Login.jsx          Sign up and log in
    Dashboard.jsx      Tabs, totals and budget
    ExpenseForm.jsx    Add and edit expenses
    ExpenseList.jsx    Search, filter, export and delete
    Charts.jsx         Pie and bar charts
    Split.jsx          Split bills
```

## Limitations
The login is for demonstration only. All data stays in your browser, so it is not secure and does not sync across devices.

## Future improvements
- Backend with real authentication and a database
- Unequal splits and groups
- Recurring expenses
- Income and savings tracking

## Author
**Prasad Shelar**: [GitHub](https://github.com/Prasad-Shelar)