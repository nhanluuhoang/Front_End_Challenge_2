'use client';

import { useQuery } from '@apollo/client';
import { useParams } from 'next/navigation';
import { GET_POST } from '@/lib/graphql/queries';
import { PostData } from '@/types';
import ProtectedRoute from '@/components/Auth/ProtectedRoute';
import PostForm from '@/components/Posts/PostForm';

export default function EditPostPage() {
  const params = useParams();
  const id = params?.id as string;

  const { data, loading, error } = useQuery<PostData>(GET_POST, {
    variables: { id },
    skip: !id,
  });

  if (loading) {
    return (
      <ProtectedRoute>
        <div className="flex items-center justify-center min-h-screen">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
        </div>
      </ProtectedRoute>
    );
  }

  if (error || !data?.post) {
    return (
      <ProtectedRoute>
        <div className="max-w-2xl mx-auto px-4 py-8">
          <div className="bg-red-50 border border-red-200 rounded-lg p-6">
            <h2 className="text-xl font-semibold text-red-800 mb-2">
              Error Loading Post
            </h2>
            <p className="text-red-600">
              {error?.message || 'Post not found'}
            </p>
          </div>
        </div>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute>
      <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Edit Post</h1>
        <PostForm post={data.post} mode="edit" />
      </div>
    </ProtectedRoute>
  );
}