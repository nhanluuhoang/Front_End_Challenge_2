import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 to-purple-600">
      <div className="text-center text-white px-4">
        <h1 className="text-5xl md:text-6xl font-bold mb-6">
          Welcome to Posts Manager
        </h1>
        <p className="text-xl md:text-2xl mb-8 text-gray-100">
          A modern GraphQL-powered application built with Next.js & Apollo Client
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/login"
            className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Get Started
          </Link>
          <Link
            href="/posts"
            className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
          >
            View Posts
          </Link>
        </div>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-lg p-6">
            <h3 className="text-xl font-semibold mb-2">GraphQL API</h3>
            <p className="text-gray-200">Powered by Apollo Client</p>
          </div>
          <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-lg p-6">
            <h3 className="text-xl font-semibold mb-2">TypeScript</h3>
            <p className="text-gray-200">Strict mode enabled</p>
          </div>
          <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-lg p-6">
            <h3 className="text-xl font-semibold mb-2">Authentication</h3>
            <p className="text-gray-200">Google OAuth integration</p>
          </div>
        </div>
      </div>
    </div>
  );
}