# BillStack - Invoice Management System

A full-stack, responsive invoice management application built with **React**, **Express**, and **Tailwind CSS**.

## 🚀 Getting Started

To get the application up and running on your local machine using the terminal:

### 1. Prerequisites
Ensure you have **Node.js** (v18+) and **npm** installed.

### 2. Installation
Clone the repository (or copy the files) and run:
```bash
npm install
```

### 3. Start Development Server
Run the following command to start both the Express backend and Vite frontend:
```bash
npm run dev
```
The application will be available at `http://localhost:3000`.

---

## 🏗 Architecture

### Full-Stack Structure
- **Backend (server.ts)**: Express.js server providing a RESTful API.
  - Persistent data storage in `invoices.json`.
  - CRUD endpoints for fetching, creating, updating, and deleting invoices.
- **Frontend (src/)**: React (Vite) Single Page Application.
  - **State Management**: React `useState` and `useEffect` for data orchestration.
  - **Theming**: Dark/Light mode persisted via `LocalStorage` and Tailwind CSS.
  - **Animations**: `framer-motion` for fluid feedback and transitions.
  - **Icons**: `lucide-react` for consistent visual language.

### Component Breakdown
- **Dashboard**: High-level statistical overview.
- **InvoiceList**: Dynamic listing with search, checkbox filters, and empty states.
- **InvoiceDetail**: Comprehensive view with status actions (Delete/Paid/Edit).
- **InvoiceModal**: Complex form with multi-field validation, line-item management, and focus trapping.

---

## 🛡 Form Validation & Rules
- **Validation**:
  - All client details (Name, Valid Email, Address) are required.
  - Project description is required.
  - At least one item must be added.
  - Quantity and Price must be positive numbers.
- **Visual Feedback**:
  - Fields highlight red on error with specific descriptive messages.
  - Modal automatically scrolls to the first error on failed submission.

---

## ♿ Accessibility (A11y)
- **Semantic HTML**: Proper use of `<main>`, `<aside>`, `<nav>`, and `<button>` tags.
- **Labels**: Every input is associated with a semantic `<label>`.
- **Keyboard Navigation**:
  - Modals can be closed using the **ESC** key.
  - Interactive elements have clear `:focus` indicators.
- **Colors**: High contrast ratios maintained in both Light and Dark modes (WCAG AA compliant).

---

## 💡 Improvements Beyond Requirements
- **Search Functionality**: Added a search bar to find invoices by ID or Client Name.
- **Layout Persistence**: Sidebar adapts to a top-bar on very small screens (Responsive design polish).
- **Interactive Feedback**: Used "Juicy" animations (scale taps, y-axis hover offsets) to improve the "feel" of the app.
