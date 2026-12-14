# Adopt a Paw — Pet Adoption Client

A responsive React + TypeScript frontend for the **Adopt a Paw** pet adoption platform, connecting animal shelters with potential adopters. Built with Vite, Tailwind CSS, TanStack Query, React Router, and Axios, backed by an ASP.NET Core Web API ([`ShelterProjectAPI`](https://github.com)).

## Tech Stack

- **Framework:** React 19 + TypeScript + Vite
- **Styling:** Tailwind CSS (`@tailwindcss/vite`) with mobile-first responsive layouts
- **Server State & Caching:** TanStack Query (`@tanstack/react-query`)
- **Routing & Guards:** React Router (`react-router-dom`) with role-based `ProtectedRoute`
- **HTTP Client:** Axios (`withCredentials: true` for ASP.NET Core Identity cookies)

## Key Features

- **Cookie-Based Authentication & Role Management:**
  - Registration supporting `Shelter` and `Adopter` roles, login, logout, and automatic session persistence via `/api/account/user-info`.
  - Role-aware navigation bar (with mobile dropdown menu) and route guards (`ProtectedRoute`) restricting shelter and adopter workflows.
- **Pet Discovery & Filtering:**
  - Responsive pet grid with real-time client-side filtering by **species** (`Dog` / `Cat`), **city**, and **availability status**.
  - Detailed pet view displaying shelter ownership, availability badge, and full description.
- **Shelter Pet & Media Management:**
  - Shelters can create, edit, and delete pet listings they own, including uploading and replacing pet photos stored on Cloudinary.
- **Adoption Application Workflow:**
  - **Adopters** can submit adoption applications with an introductory message and track application statuses (`Pending`, `Approved`, `Rejected`) under **My Applications**.
  - **Shelters** can review incoming pending applications across all their listed pets from a unified **Applications** inbox (or per pet) and approve or reject requests.

## Project Structure

```text
src/
├── api/            # Axios instance (agent.ts) and typed API modules (account, pets, applications)
├── components/     # Reusable UI & guards (Navbar, PetCard, FilterBar, ProtectedRoute)
├── hooks/          # Custom hooks (useAccount for auth state & mutations)
├── pages/          # Route views (Home, Login, Register, Pets, PetDetails, Create/Edit Pet, Applications)
└── types/          # TypeScript DTOs matching the ASP.NET Core API
```

## Local Setup & Running

### 1. Start the Backend API (`ShelterProjectAPI`)

1. **Clone the backend repository:**

   ```bash
   git clone https://github.com
   cd ShelterProjectAPI
   ```

2. **Configure Cloudinary credentials:**
   Create an `appsettings.Development.json` file inside `ShelterProjectsApi/`:

   ```json
   {
     "CloudinarySettings": {
       "CloudName": "your-cloud-name",
       "ApiKey": "your-api-key",
       "ApiSecret": "your-api-secret"
     }
   }
   ```

3. **Apply database migrations and run the API:**
   ```bash
   dotnet ef database update -p Persistence -s ShelterProjectsApi
   dotnet run --project ShelterProjectsApi
   ```
   The API will run at `https://localhost:7009` with CORS enabled for `http://localhost:5173`.

### 2. Start the Frontend Client (`shelter-client`)

1. **Clone the frontend repository:**

   ```bash
   git clone https://github.com/horvath86/ShelterProjectApp
   cd shelter-client
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your browser.
