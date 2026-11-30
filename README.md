# Kalinoo Shop

A Persian e-commerce web application built with React, TypeScript, and Supabase. Kalinoo Shop provides a responsive shopping experience with product browsing, search and filtering, user authentication, shopping cart management, and a checkout process.

## Features

- **Product Catalog** – Browse products and view individual product details.
- **Search & Filtering** – Search products, filter by category, brand, rating, and discounts.
- **Product Sorting** – Sort products by price, rating, and discount.
- **User Authentication** – Register, log in, and manage user sessions.
- **Shopping Cart** – Add products, update quantities, and remove items.
- **Cart Synchronization** – Synchronize authenticated users' carts with Supabase.
- **Wishlist & Browsing History** – Save favorite products and keep track of viewed products.
- **Product Reviews** – Authenticated users can submit product reviews.
- **Checkout** – Submit shipping information and create orders.
- **Order Management** – Store orders, order items, and payment records.
- **Responsive Design** – Optimized for desktop and mobile devices.
- **Persian RTL Interface** – Designed for Persian-speaking users.

## Tech Stack

### Frontend
- React
- TypeScript
- Vite
- React Router
- Tailwind CSS
- shadcn/ui
- Lucide React

### State Management & Data Fetching
- Zustand
- TanStack Query

### Backend & Database
- Supabase
- PostgreSQL
- Supabase Authentication
- Row Level Security (RLS)
- Supabase RPC Functions

## Getting Started

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
cd kalinoo-shop
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_publishable_key
```

Replace the placeholder values with your Supabase project credentials.

**Important:** Never expose your Supabase secret or service role key in frontend environment variables.

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal.

### 5. Build for production

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## Database & Security

The application uses Supabase as its backend and PostgreSQL as its database.

- Row Level Security (RLS) protects user-specific data.
- Authenticated users can access their own cart and order data.
- Review submission is restricted to authenticated users.
- Database functions handle order creation and related operations.

## Deployment

The application can be deployed using [Vercel](https://vercel.com/).

Configure the following environment variables in your Vercel project:

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

After configuring the variables, deploy or redeploy the project.

## Planned Features

- **Admin Dashboard** – A dedicated administration panel for managing the store.
- Product management (create, update, and delete products).
- Category and brand management.
- Order management and status updates.
- Customer and review management.
- Store analytics and dashboard statistics.

## Project Status

Kalinoo Shop is an ongoing project. The customer-facing shopping experience is under development, with an admin dashboard planned for a future update.

## License

This project is currently intended for portfolio and educational purposes.