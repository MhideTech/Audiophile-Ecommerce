# Audiophile E-commerce Platform

Audiophile is a modern, full-stack e-commerce application built with Next.js and Convex. It provides a seamless shopping experience for high-quality audio gear, featuring a complete checkout process and order confirmation emails.

## Features

- **Full E-commerce Flow**: Browse products, view details, add items to the cart, and complete purchases.
- **Responsive Design**: A beautiful, mobile-first interface that looks great on any device.
- **Advanced Cart Management**: Easily update item quantities or remove them from the cart.
- **Multi-Step Checkout Form**: A comprehensive checkout process with real-time form validation.
- **Persistent Backend**: Orders are securely stored in a Convex database.
- **Transactional Emails**: Customers receive an HTML order confirmation email after a successful purchase.
- **Serverless Functions**: Powered by Convex for database mutations and queries.

## Tech Stack

- **Framework**: Next.js (App Router)
- **Language**: TypeScript
- **Backend & Database**: Convex
- **Styling**: Tailwind CSS
- **State Management**: React Context API (`useCart`)
- **Email Service**: Nodemailer (with Gmail) / Resend (optional)
- **Form Validation**: Custom validation logic
- **Deployment**: Vercel

## Getting Started

Follow these instructions to set up and run the project on your local machine.

### Prerequisites

- Node.js (v18 or later)
- npm, yarn, or pnpm

### 1. Clone the Repository

Clone the project to your local machine.

```bash
git clone https://github.com/MhideTech/audiophile-ecommerce
cd audiophile-ecommerce
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

### 3. Set Up Convex Backend
- 1. Log in to Convex: If you don't have an account, sign up for free.
````bash
npx convex login
````

- 2. Initialize Convex: Run the `dev` command to create a new Convex project and start the development server. This will also generate the necessary TypeScript files in `convex/_generated`.

````bash
npx convex dev
````
Follow the prompts in the terminal to select your team and create a new project. Once complete, Convex will push your database schema from `convex/schema.ts`.

### 4. Configure Environment Variables
Create a `.env.local` file in the root of your project. 

```bash
touch .env.local
```
Now, add the following variables to your new `.env.local` file: 
* `NEXT_PUBLIC_CONVEX_URL`: You can get this URL by running `npx convex deploy` in your terminal or from your project's settings page on the Convex Dashboard. 
* `NEXT_PUBLIC_APP_URL`: For local development, this should be `http://localhost:3000`. 
* `EMAIL_USER`: Your Gmail address (e.g., your.email@gmail.com). 
* `EMAIL_PASS`: A Google App Password for your account. Do not use your regular password. You must enable 2-Step Verification to generate one. 

Your file should look like this: 
```bash
# Convex Backend URL 
NEXT_PUBLIC_CONVEX_URL=https://your-project-name.convex.cloud 

# Base URL of the application 
NEXT_PUBLIC_APP_URL=http://localhost:3000 

# Email configuration for Nodemailer (using Gmail)
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-generated-app-password 
```
### 5. Run the Development Server 
Start the Next.js development server. 
````bash
npm run dev
```` 
Open `http://localhost:3000` in your browser to see the application running.