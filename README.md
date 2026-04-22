# \# BillStack - Invoice Management System

# 

# A full-stack, responsive invoice management application built with \*\*React\*\*, \*\*Express\*\*, and \*\*Tailwind CSS\*\*.

# 

# \*\*Author\*\*: Joseph Tuta (JAE5IVE)

# 

# \*\*Live Demo\*\*: \[billstackk.netlify.app](https://billstackk.netlify.app/)  

# \*\*Source Code\*\*: \[github.com/JAE5IVE/billstack](https://github.com/JAE5IVE/billstack)

# 

# \## Getting Started

# 

# To get the application up and running on your local machine using the terminal:

# 

# \### 1. Prerequisites

# Ensure you have \*\*Node.js\*\* (v18+) and \*\*npm\*\* installed.

# 

# \### 2. Installation

# Clone the repository and run:

# ```bash

# git clone https://github.com/JAE5IVE/billstack.git

# cd billstack

# npm install

# ```

# 

# \### 3. Start Development Server

# Run the following command to start both the Express backend and Vite frontend:

# ```bash

# npm run dev

# ```

# The application will be available at `http://localhost:3000`.

# 

# \---

# 

# \## Architecture

# 

# \### Full-Stack Structure

# \- \*\*Backend (server.ts)\*\*: Express.js server providing a RESTful API.

# &#x20; - Persistent data storage in `invoices.json`.

# &#x20; - CRUD endpoints for fetching, creating, updating, and deleting invoices.

# \- \*\*Frontend (src/)\*\*: React (Vite) Single Page Application.

# &#x20; - \*\*State Management\*\*: React `useState` and `useEffect` for data orchestration.

# &#x20; - \*\*Theming\*\*: Dark/Light mode persisted via `LocalStorage` and Tailwind CSS v4.

# &#x20; - \*\*Animations\*\*: `framer-motion` for fluid feedback and transitions.

# &#x20; - \*\*Icons\*\*: `lucide-react` for consistent visual language.

# 

# \### Component Breakdown

# \- \*\*Dashboard\*\*: High-level statistical overview with dynamic currency detection.

# \- \*\*InvoiceList\*\*: Dynamic listing with search, status filters, and empty states.

# \- \*\*InvoiceDetail\*\*: Comprehensive view with status actions (Delete/Paid/Edit).

# \- \*\*InvoiceModal\*\*: Complex form with multi-field validation, line-item management, and focus trapping.

# 

# \---

# 

# \## Trade-offs \& Decisions

# 

# \- \*\*Local Storage vs Backend\*\*: While the app is full-stack, it uses a local `invoices.json` instead of a heavy database (like PostgreSQL). This prioritizes \*\*speed of setup\*\* and \*\*portability\*\* for reviews while maintaining persistence.

# \- \*\*CSS-in-JS vs Utility CSS\*\*: I used \*\*Tailwind CSS v4\*\* over libraries like Styled Components. This ensures a \*\*tiny bundle size\*\* and allows for rapid responsive styling without context-switching between JS and CSS files.

# \- \*\*Prop Drilling vs Context\*\*: For an app of this size, I stuck to standard prop drilling and local state. Adding Redux or large Context providers would have introduced \*\*unnecessary boilerplate\*\* for a single-person dashboard.

# 

# \---

# 

# \## Improvements Beyond Requirements

# 

# \- \*\*Multi-Currency Support\*\*: Users can switch between \*\*GBP, USD, EUR, and NGN\*\* during invoice creation. The UI dynamically adjusts symbols across the entire app.

# \- \*\*Search Functionality\*\*: Added a real-time search bar to find invoices by ID or Client Name instantly.

# \- \*\*Logo \& Branding\*\*: Designed a custom SVG favicon and branded the app as \*\*BillStack\*\* for a professional look.

# \- \*\*Smart Dashboard\*\*: The stats cards automatically detect if you use a single currency or a mix (using a Sigma symbol "Σ" for mixed sums).

# \- \*\*Responsive Navigation\*\*: The sidebar transforms into a top-bar on mobile, optimizing vertical space for the invoice list.

# 

# \---

# 

# \## Accessibility (A11y)

# 

# \- \*\*Semantic HTML\*\*: Proper use of `<main>`, `<aside>`, `<nav>`, and `<button>` tags.

# \- \*\*Labels\*\*: Every input is associated with a semantic `<label>`.

# \- \*\*Keyboard Navigation\*\*:

# &#x20; - Modals can be closed using the \*\*ESC\*\* key.

# &#x20; - Interactive elements have clear `:focus` indicators.

# \- \*\*Colors\*\*: High contrast ratios maintained in both Light and Dark modes.



