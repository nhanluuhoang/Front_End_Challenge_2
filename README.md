# Posts Management Application

A modern, full-featured web application for managing posts built with Next.js 14, TypeScript, Apollo Client, and GraphQL.

## 🚀 Features

- ✅ **Authentication**: Google OAuth integration using NextAuth.js
- ✅ **CRUD Operations**: Create, Read, Update, and Delete posts
- ✅ **Infinite Scroll**: Seamless pagination for browsing posts
- ✅ **Search**: Real-time search functionality
- ✅ **GraphQL API**: Powered by Apollo Client consuming GraphQLZero API
- ✅ **TypeScript Strict Mode**: Full type safety
- ✅ **Unit Tests**: Comprehensive test coverage with Jest
- ✅ **Responsive Design**: Mobile-first approach with Tailwind CSS
- ✅ **Protected Routes**: Secure pages requiring authentication

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript (Strict Mode)
- **GraphQL Client**: Apollo Client
- **Authentication**: NextAuth.js with Google Provider
- **Styling**: Tailwind CSS
- **Testing**: Jest + React Testing Library
- **API**: GraphQLZero (https://graphqlzero.almansi.me)

## 📦 Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd posts-management-app
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env.local` file in the root directory:
```env
# NextAuth Configuration
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key-here

# Google OAuth Credentials
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret

# GraphQL API
NEXT_PUBLIC_GRAPHQL_ENDPOINT=https://graphqlzero.almansi.me/api
```

4. Generate NextAuth secret:
```bash
openssl rand -base64 32
```

5. Set up Google OAuth:
   - Go to [Google Cloud Console](https://console.cloud.google.com)
   - Create a new project or select existing
   - Enable Google+ API
   - Create OAuth 2.0 credentials
   - Add authorized redirect URI: `http://localhost:3000/api/auth/callback/google`
   - Copy Client ID and Client Secret to `.env.local`

## 🚀 Development

Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🧪 Testing

Run tests:
```bash
npm test
```

Run tests in watch mode:
```bash
npm run test:watch
```

## 📁 Project Structure

```
posts-management-app/
├── src/
│   ├── app/                    # Next.js app router pages
│   │   ├── api/auth/          # NextAuth API routes
│   │   ├── login/             # Login page
│   │   ├── posts/             # Posts pages
│   │   │   ├── [id]/         # Post detail & edit
│   │   │   └── create/       # Create post
│   │   ├── layout.tsx         # Root layout
│   │   └── page.tsx           # Home page
│   ├── components/            # React components
│   │   ├── Auth/             # Authentication components
│   │   ├── Layout/           # Layout components
│   │   └── Posts/            # Post-related components
│   ├── contexts/             # React contexts
│   │   └── AuthContext.tsx   # Authentication context
│   ├── lib/                  # Utility libraries
│   │   ├── apollo-client.ts  # Apollo Client setup
│   │   └── graphql/          # GraphQL queries & mutations
│   └── types/                # TypeScript type definitions
├── tests/                    # Unit tests
├── .env.example             # Environment variables template
├── jest.config.js           # Jest configuration
├── next.config.js           # Next.js configuration
├── tailwind.config.ts       # Tailwind CSS configuration
└── tsconfig.json            # TypeScript configuration
```

## 🔑 Key Features Implementation

### Authentication
- Google OAuth via NextAuth.js
- Protected routes with automatic redirects
- Session management with React Context

### GraphQL Integration
- Apollo Client with InMemoryCache
- Optimized caching strategies
- Error handling and loading states

### Infinite Scroll
- React Infinite Scroll Component
- Automatic data fetching on scroll
- Efficient pagination

### Search
- Real-time client-side filtering
- Debounced search input
- Clear search functionality

## 🚢 Deployment

### Deploy to Vercel

1. Push your code to GitHub

2. Import project to Vercel:
   - Go to [Vercel](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository

3. Configure environment variables:
   - Add all variables from `.env.local`
   - Update `NEXTAUTH_URL` to your production URL

4. Deploy!

The app will be automatically deployed and available at your Vercel URL.

## 📝 API Documentation

This project uses the GraphQLZero API. Key operations:

### Queries
- `posts(options: PageQueryOptions)` - Get paginated posts
- `post(id: ID!)` - Get single post by ID

### Mutations
- `createPost(input: CreatePostInput!)` - Create new post
- `updatePost(id: ID!, input: UpdatePostInput!)` - Update existing post
- `deletePost(id: ID!)` - Delete post

## 🧪 Test Coverage

- Component rendering tests
- User interaction tests
- Authentication flow tests
- Form validation tests
- API integration tests
