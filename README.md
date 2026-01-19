# Pitchify

<div>
  <img src="public/Pitchify.png" alt="Pitchify Logo" width="200" />
</div>

**Pitchify** is a modern platform for entrepreneurs to pitch their startup ideas, connect with other founders, and get noticed in virtual competitions. Built with Next.js 15, Sanity, and Tailwind CSS.

## 🚀 Tech Stack

- **Framework:** [Next.js 15](https://nextjs.org/) (App Router)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Animations:** [GSAP](https://gsap.com/)
- **Content Management:** [Sanity.io](https://www.sanity.io/)
- **Authentication:** [Auth.js (NextAuth)](https://authjs.dev/)
- **Language:** TypeScript
- **UI Components:** [Shadcn UI](https://ui.shadcn.com/)

## ✨ Features

- **Live Content:** Real-time updates using Sanity Live Content API.
- **Authentication:** Secure GitHub login via NextAuth.
- **Search:** Instant search functionality for startup pitches.
- **Responsive Design:** Fully responsive UI built with Tailwind CSS.
- **Interactive UI:** Smooth animations powered by GSAP.
- **Modern Architecture:** Server Components, Server Actions, and Suspense.

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

1.  **Clone the repository:**

    ```bash
    git clone https://github.com/yourusername/pitchify.git
    cd pitchify
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    ```

3.  **Set up Environment Variables:**

    Create a `.env.local` file in the root directory and add the following variables:

    ```env
    NEXT_PUBLIC_SANITY_DATASET="production"
    NEXT_PUBLIC_SANITY_PROJECT_ID="your_project_id"
    NEXT_PUBLIC_SANITY_API_VERSION="2025-02-01"
    SANITY_WRITE_TOKEN="your_sanity_write_token"

    AUTH_SECRET="your_nextauth_secret"
    AUTH_GITHUB_ID="your_github_client_id"
    AUTH_GITHUB_SECRET="your_github_client_secret"
    ```

4.  **Run the development server:**

    ```bash
    npm run dev
    ```

    Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 📂 Project Structure

```
├── app/                  # Next.js App Router pages and layouts
│   ├── (root)/           # Main application routes
│   ├── api/              # API routes
│   └── studio/           # Sanity Studio embedded route
├── components/           # React components (UI, features)
├── lib/                  # Utility functions and actions
├── sanity/               # Sanity configuration and schemas
├── public/               # Static assets
└── ...
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.
