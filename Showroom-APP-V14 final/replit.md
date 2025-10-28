# Car Showroom Management System

## Overview
A comprehensive car showroom management application designed for auto dealerships. This system facilitates the management of car inventory, customer relations, sales, purchases, payments, and expenses. It aims to provide an all-in-one solution for streamlining dealership operations and generating business insights.

## Recent Changes (October 28, 2025)
- **Sales Tab Date Filters**: Added comprehensive date filtering to Sales page (Today, This Week, This Month, All Time, Custom Range) matching the Expenses page functionality for better sales analytics
- **Reports Enhancements**: 
  - Added "Cost of Goods/Car" card displaying total purchase cost of vehicles
  - Updated Monthly Profit and Total Profit displays to show corresponding revenue amounts alongside profit figures for better financial visibility
  - Enhanced Profit Analysis section with revenue breakdowns
- **UI Improvement**: Fixed calendar icon display in Expenses tab Total Expenses card, changed to CalendarDays icon for better visual consistency
- **Custom Date Range Filters**: Added "Custom Range" option to both Expenses and Reports pages, allowing users to select specific from/to dates for filtering transactions
- **Purchases Edit/Delete**: Implemented full edit and delete functionality for purchases, matching the capabilities of other entities (expenses, sales)
- **Profit Calculation Update**: Modified reports to calculate profit based on actual payments received (totalPaid) rather than full sale price, providing more accurate cash-based financial reporting

## User Preferences
I prefer iterative development with clear communication on significant changes. Please ask before making major architectural changes or introducing new dependencies. I appreciate detailed explanations for complex solutions. Do not make changes to the `shared/schema.ts` file without explicit instruction.

## System Architecture
The application is built with a React frontend, an Express backend, and a PostgreSQL database.

**Frontend:**
*   **Framework:** React 18 with Vite and TypeScript.
*   **UI/UX:** Utilizes Tailwind CSS and `shadcn/ui` for a modern, responsive design. Radix UI primitives are used for accessible components.
*   **State Management:** TanStack Query (React Query) handles data fetching, caching, and state synchronization.
*   **Routing:** Wouter for client-side navigation.
*   **Forms:** React Hook Form with Zod for robust form validation.

**Backend:**
*   **Framework:** Express with TypeScript.
*   **API:** Provides RESTful endpoints for managing all showroom data (cars, customers, sales, purchases, payments, expenses).
*   **Database ORM:** Drizzle ORM for type-safe interaction with PostgreSQL.
*   **File Storage:** Includes basic file storage handling.

**Database Schema:**
*   **Core Entities:** `cars` (vehicle inventory), `car_images` (multiple images per car), `customers` (buyers/sellers), `sales` (sales transactions), `purchases` (purchase transactions), `payments` (payment records), `expenses` (showroom expenses).

**Key Features:**
*   **Dashboard:** Provides an operational overview and key metrics.
*   **Inventory Management:** Detailed tracking of vehicles.
*   **Customer Management:** Comprehensive buyer and seller information.
*   **Sales & Purchase Tracking:** Record and manage all vehicle transactions.
*   **Payment & Expense Management:** Handle financial inflows and outflows.
*   **Reporting:** Generate business reports including profit/loss analysis.
*   **UI/UX Decisions:** Application rebranded as "Al Raza Motors" with a focus on clean, professional branding. Print layouts (e.g., delivery letters) are optimized for A4 size with specific margins and formatting.

**Technical Implementations:**
*   **Development Environment:** Vite for fast development with Hot Module Reloading (HMR).
*   **Database Migrations:** Managed via Drizzle Kit.
*   **Authentication:** Session-based authentication with `SameSite=None`, `Secure`, and `Partitioned` cookies for compatibility across different environments (including Replit's iframe webview when opened in a new tab).
*   **Currency:** All currency displays use "Rs" (Pakistani Rupees) format.

## External Dependencies
*   **Database:** PostgreSQL (specifically Neon serverless PostgreSQL for production, and Replit PostgreSQL for development).
*   **Frontend Libraries:** React, Vite, Tailwind CSS, shadcn/ui, Radix UI, TanStack Query, Wouter, React Hook Form, Zod.
*   **Backend Libraries:** Express, Drizzle ORM.