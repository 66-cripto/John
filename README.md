# Nexus Critique - AI Website Analysis Platform

A modern web application that uses AI to analyze and critique websites for UX, SEO, performance, and accessibility.

## Features

- 🤖 **AI-Powered Analysis** - Uses OpenAI's GPT to provide intelligent website critiques
- 🔐 **User Authentication** - Secure signup and login system
- 📊 **Dashboard** - Track all your website critiques
- 🎨 **Modern Dark UI** - Beautiful and responsive design
- ⚡ **Fast & Scalable** - Built with Next.js 14

## Tech Stack

- **Frontend**: React 18 + Next.js 14
- **Backend**: Next.js API Routes
- **Database**: SQLite with Prisma ORM
- **Authentication**: JWT + bcryptjs
- **Styling**: Tailwind CSS
- **AI**: OpenAI API (GPT-3.5 Turbo)

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- OpenAI API Key

### Installation

1. Clone the repository:
```bash
git clone https://github.com/66-cripto/John.git
cd John
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

4. Update `.env.local` with your values:
```
VITE_OPENAI_API_KEY=your_openai_api_key
DATABASE_URL="file:./dev.db"
JWT_SECRET=your_jwt_secret
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

5. Initialize the database:
```bash
npx prisma migrate dev --name init
```

6. Run the development server:
```bash
npm run dev
```

7. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
John/
├── app/
│   ├── api/
│   │   ├── auth/
│   │   │   ├── login/route.ts
│   │   │   └── signup/route.ts
│   │   └── analyze/route.ts
│   ├── dashboard/page.tsx
│   ├── login/page.tsx
│   ├── signup/page.tsx
│   ├── page.tsx
│   ├── layout.tsx
│   └── globals.css
├── prisma/
│   └── schema.prisma
├── package.json
├── tsconfig.json
└── README.md
```

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Create a new user account
- `POST /api/auth/login` - Login with email and password

### Analysis
- `POST /api/analyze` - Analyze a website URL

## Usage

### Analyzing a Website

1. Visit the home page or dashboard
2. Enter a website URL
3. Click "Analyze Website"
4. Wait for AI to generate the critique
5. View detailed feedback on UX, SEO, performance, etc.

### Creating an Account

1. Click "Start Critique" on the home page
2. Enter your details
3. Create your account
4. Access your personal dashboard

## Environment Variables

| Variable | Description |
|----------|-------------|
| `VITE_OPENAI_API_KEY` | Your OpenAI API key |
| `DATABASE_URL` | Database connection string |
| `JWT_SECRET` | Secret key for JWT signing |
| `NEXT_PUBLIC_APP_URL` | Public app URL |

## Development

### Database Management

```bash
# View database in Prisma Studio
npx prisma studio

# Create a new migration
npx prisma migrate dev --name your_migration_name

# Reset database (development only)
npx prisma migrate reset
```

### Building for Production

```bash
npm run build
npm run start
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Support

For issues and questions, please open an issue on GitHub.
