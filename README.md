# HireInfluencer - Influencer Marketing Platform

A modern influencer marketing platform built with React, TypeScript, and shadcn/ui components.

## Technology Stack

This project is built with:

- **Vite** - Fast build tool and development server
- **TypeScript** - Type-safe JavaScript
- **React** - UI library
- **shadcn/ui** - Beautiful and accessible UI components
- **Tailwind CSS** - Utility-first CSS framework

## Features

- **Influencer Discovery** - Browse and filter influencers by category, followers, and engagement
- **Campaign Management** - Create and manage marketing campaigns
- **Payment Tracking** - Monitor payments and earnings
- **Analytics Dashboard** - View platform statistics and performance metrics
- **Multi-role Support** - Separate dashboards for Brands, Creators, and Agencies

## Demo Data

The application includes comprehensive demo data including:
- 6 sample influencers across different categories (Fashion, Technology, Food, Fitness, Travel, Gaming)
- 5 sample campaigns with various statuses and budgets
- Payment history and analytics
- Todo management system

## File Structure

```
src/
├── components/          # React components
│   ├── Home/           # Homepage components
│   ├── Layout/         # Layout components
│   └── ui/             # shadcn/ui components
├── contexts/           # React contexts
├── hooks/              # Custom React hooks
├── lib/                # Utility functions and data
├── pages/              # Page components
│   ├── auth/           # Authentication pages
│   └── dashboard/      # Dashboard pages
└── main.tsx           # Application entry point
```

## Components

- All shadcn/ui components are pre-downloaded and available at `@/components/ui`
- Custom components are organized by feature in the `components/` directory

## Styling

- Global styles are in `src/index.css`
- Tailwind CSS classes are used throughout the application
- Custom styling can be added via Tailwind configuration

## Development

### Prerequisites

- Node.js (v16 or higher)
- pnpm (recommended) or npm

### Installation

```shell
# Install dependencies
pnpm install
```

### Development Server

```shell
# Start development server
pnpm run dev
```

The application will be available at `http://localhost:5173`

### Building for Production

```shell
# Build for production
pnpm run build
```

### Preview Production Build

```shell
# Preview production build
pnpm run preview
```

## Demo Access

The application includes demo data for testing:
- **Influencers**: Browse 6 sample influencers with detailed profiles
- **Campaigns**: View 5 sample campaigns with different statuses
- **Payments**: See payment history and pending transactions
- **Analytics**: Explore platform statistics and growth metrics

## Note

- The `@/` path alias points to the `src/` directory
- This is a demo application with mock data - no real database connection required
- All data is client-side and resets on page refresh
