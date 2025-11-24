'use client';

import ProtectedRoute from '@/components/Auth/ProtectedRoute';
import PostForm from '@/components/Posts/PostForm';

export default function CreatePostPage() {
  return (
    <ProtectedRoute>
      <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">
          Create New Post
        </h1>
        <PostForm mode="create" />
      </div>
    </ProtectedRoute>
  );
}