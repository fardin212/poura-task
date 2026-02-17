# Product Listing Application

### Production-Ready Architecture with Next.js 16 & TanStack Ecosystem

A modern, scalable product listing application built with **Next.js 16
(App Router)** and **React 19**, leveraging the TanStack ecosystem for
performant server-state management and rendering optimization.

This project was engineered not merely for functional completeness, but
with a deliberate emphasis on:

-   Scalability
-   Performance Optimization
-   Strict Type Safety
-   Clean Architecture
-   Production Readiness

------------------------------------------------------------------------

## 🚀 Technology Stack

-   Next.js 16 (App Router + Turbopack)
-   React 19
-   TypeScript (Strict Mode Enabled)
-   @tanstack/react-query -- Server state management
-   @tanstack/react-virtual -- Virtualized rendering
-   Headless UI -- Accessible UI primitives
-   Axios -- API abstraction layer

------------------------------------------------------------------------

## 📐 Architectural Overview

The project follows a clear separation of concerns aligned with modern
frontend architecture standards:

src/ ├── app/ → Route definitions (App Router) ├── components/ →
Reusable and isolated UI components ├── services/ → API layer (data
access abstraction) ├── providers/ → Global providers (React Query,
etc.)

This structure ensures maintainability, extensibility, and logical
ownership of responsibilities.

------------------------------------------------------------------------

## 🔍 Key Architectural Decisions

### 1️⃣ Server State Management via React Query

Instead of relying on local component state or manual useEffect-based
fetching, the application adopts React Query for declarative server
state handling.

Advantages:

-   Declarative data fetching
-   Automatic caching
-   Cache isolation per filter state
-   Background refetching
-   Reduced boilerplate logic

Example query key structure:

queryKey: \["products", selectedCategories\]

This guarantees:

-   Proper cache separation
-   Targeted refetching only when filters change
-   Seamless scalability for pagination or search extensions

------------------------------------------------------------------------

### 2️⃣ Virtualized MultiSelect (Performance-Oriented Design)

The MultiSelect component integrates:

@tanstack/react-virtual

Rationale:

-   Prevents full DOM rendering of large datasets
-   Improves runtime performance
-   Ensures compatibility with React 19
-   Uses a modern and actively maintained virtualization solution

Although the current dataset is limited in size, virtualization
guarantees future scalability without architectural refactoring.

------------------------------------------------------------------------

### 3️⃣ Client-Side Filtering Strategy

Filtering logic is abstracted within the service layer:

getProducts(categories: string\[\])

Design Justification:

-   Many mock APIs lack support for multi-category filtering
-   Centralizes filtering logic
-   Enables seamless migration to server-side filtering
-   Strict adherence to the Single Responsibility Principle (SRP)

------------------------------------------------------------------------

### 4️⃣ Strict TypeScript Enforcement

The project enforces strict TypeScript standards:

-   No implicit any
-   Fully typed API responses
-   Strongly typed component props
-   Compile-time validation of contracts

This ensures:

-   Long-term maintainability
-   Developer confidence
-   Reduced runtime errors
-   Better refactor safety

------------------------------------------------------------------------

## 🎯 Implemented Features

-   Product listing page
-   Dynamic product detail routing
-   Multi-category filtering
-   Virtualized MultiSelect dropdown
-   Search within dropdown
-   Select All / Clear All functionality
-   React Query caching layer
-   Optimized production build

------------------------------------------------------------------------

## ⚡ Performance Considerations

-   Virtualized rendering in dropdown lists
-   Memoized filtered options
-   Cache segmentation via structured query keys
-   Minimization of unnecessary re-renders

------------------------------------------------------------------------

## 📦 Installation & Setup

Install dependencies:

npm install npm run dev

Production build:

npm run build npm start

------------------------------------------------------------------------

## 🧠 Potential Future Enhancements

-   URL synchronization for filter state
-   Server-side pagination
-   Debounced search input
-   Error boundary implementation
-   Unit testing (React Testing Library + Vitest)
-   End-to-end testing (Playwright)

------------------------------------------------------------------------

## 💡 Architectural Philosophy

This implementation intentionally prioritizes:

-   Scalability over shortcuts
-   Declarative patterns over imperative logic
-   Performance readiness
-   Clear separation of concerns
-   Long-term maintainability

------------------------------------------------------------------------

## 🏁 Final Remarks

The objective of this implementation was not merely to achieve
functional correctness, but to deliver a solution engineered with
production-level standards in mind --- as if it were intended for
immediate deployment in a real-world environment.
