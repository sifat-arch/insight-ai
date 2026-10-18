# 🚀 InsightAI — AI-Powered Content & SEO Platform

> An intelligent content creation platform designed to help writers and creators research topics, generate content, optimize SEO, and discover relevant news using AI-powered tools.

**InsightAI** is a modern web application built to make content creation smarter and more efficient. By combining AI-powered writing assistance with SEO analysis, plagiarism checking, and news aggregation, InsightAI helps users streamline their content workflow in one place.

---

## ✨ Key Features

### 🤖 AI-Powered Writing Tools
- Generate content with AI assistance.
- Improve existing content and refine writing.
- Get ideas and suggestions to enhance content quality.
- Streamline the writing workflow with intelligent tools.

### 🔍 SEO Optimization
- Access AI-assisted SEO tools for content optimization.
- Analyze content to help improve search visibility.
- Generate SEO-friendly content and recommendations.

### 🛡️ Plagiarism Checking
- Check content for potential similarities with existing sources.
- Help identify content that may require further review.
- Support a more original and responsible writing workflow.

> Note: Plagiarism detection results depend on the underlying service and its source coverage. They should not be treated as proof that content is completely original.

### 📰 News Aggregation
- Discover relevant news and information.
- Explore content from external news sources and APIs.
- Support research and topic discovery for content creation.

### 🔐 Authentication & User Management
- User authentication with Better Auth.
- Secure account access and session management.
- Support user-specific application experiences.

### 💳 Subscription & Payments
- Stripe integration for subscription-related functionality.
- Support paid plans and subscription workflows.
- Provide a foundation for managing premium features.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Next.js | Full-stack React framework |
| React | User interface |
| TypeScript | Type safety |
| Tailwind CSS | Styling and responsive design |
| shadcn/ui | UI components |
| Framer Motion | Animations and interactions |
| Gemini API | AI-powered features |
| MongoDB | Data storage |
| Mongoose | MongoDB object modeling |
| Better Auth | Authentication |
| Stripe | Subscription and payment integration |
| Cloudinary | Cloud-based media management |
| Recharts / Chart.js | Data visualization |
| Axios | HTTP requests |
| Nodemailer | Email functionality |

---

## 🏗️ Application Overview

InsightAI brings together multiple content-related workflows in a single web application.

1. **Create:** Generate and improve content with AI-assisted writing tools.
2. **Optimize:** Use SEO tools to help refine content for search engines.
3. **Review:** Check content for potential plagiarism and similarities.
4. **Discover:** Explore news and external information for research.
5. **Manage:** Access account-related functionality and subscription features.

---

## 🚀 Getting Started

Follow these steps to run InsightAI locally.

### Prerequisites

Make sure you have the following installed or configured:

- Node.js
- npm, pnpm, or another compatible package manager
- MongoDB connection
- Gemini API credentials
- Stripe credentials if you want to use payment-related functionality
- Any additional API credentials required by enabled integrations

### 1. Clone the Repository

```bash
git clone https://github.com/sifat-arch/insight-ai.git
cd insight-ai
```

### 2. Install Dependencies

Using npm:

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env.local` file in the project root.

Add the environment variables required by your application, such as:

```env
# Database
MONGODB_URI=your_mongodb_connection_string

# AI Integration
GEMINI_API_KEY=your_gemini_api_key

# Authentication
BETTER_AUTH_SECRET=your_auth_secret
BETTER_AUTH_URL=http://localhost:3000

# Payments
STRIPE_SECRET_KEY=your_stripe_secret_key
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
STRIPE_WEBHOOK_SECRET=your_stripe_webhook_secret

# External APIs
NEWS_API_KEY=your_news_api_key

# Cloud Storage
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

**Important:** These variable names are illustrative. Check the application's source code and existing environment configuration to confirm the exact names and which variables are required. Remove unused entries and never commit real credentials to GitHub.

### 4. Start the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 5. Build for Production

```bash
npm run build
```

Start the production server:

```bash
npm start
```

---

## 📁 Project Structure

The repository uses Next.js. The following is an illustrative structure; update it to match the actual folders and modules in the project.

```text
insight-ai/
├── public/                 # Static assets
├── src/
│   ├── app/                # App Router pages and layouts
│   ├── components/         # Reusable UI components
│   ├── lib/                # Shared utilities and integrations
│   └── ...                 # Other application modules
├── .gitignore
├── next.config.ts
├── package.json
├── tsconfig.json
└── README.md
```

---

## 🔒 Security Considerations

- Keep API keys and private credentials in environment variables.
- Never expose secret API keys in client-side code.
- Validate user input before processing it.
- Protect subscription and payment operations on the server.
- Verify Stripe webhook signatures before trusting payment events.
- Review external API responses and handle errors gracefully.

---

## 🌱 Future Improvements

Potential areas for future development include:

- Enhanced AI writing workflows.
- More advanced SEO analysis and recommendations.
- Improved content research and organization.
- Additional AI model integrations.
- Expanded subscription plans and usage controls.
- Better writing history and content management.
- Improved performance and accessibility.

---

## 👨‍💻 Author

**Sifat Ullah** — Full Stack Web Developer

- **GitHub:** [@sifat-arch](https://github.com/sifat-arch)
- **Email:** [sifatullah1004@gmail.com](mailto:sifatullah1004@gmail.com)
- **Portfolio:** [Visit Portfolio](https://cute-lokum-f5a354.netlify.app/)

---

## 📄 License

Check the repository for licensing information before distributing or reusing this project.

---

Built with ❤️ using Next.js, TypeScript, and AI-powered technologies.
