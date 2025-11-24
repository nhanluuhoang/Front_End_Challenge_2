'use client';

import { useQuery, useMutation } from '@apollo/client';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import { GET_POST } from '@/lib/graphql/queries';
import { DELETE_POST } from '@/lib/graphql/mutations';
import { PostData } from '@/types';
import ProtectedRoute from '@/components/Auth/ProtectedRoute';

export default function PostDetailPage() {
  const router = useRouter();
  const params = useParams();
  const id = params?.id as string;

  const { data, loading, error } = useQuery<PostData>(GET_POST, {
    variables: { id },
    skip: !id,
  });

  const [deletePost, { loading: deleteLoading }] = useMutation(DELETE_POST, {
    onCompleted: () => {
      router.push('/posts');
    },
    onError: (error) => {
      alert(`Error deleting post: ${error.message}`);
    },
  });

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      try {
        await deletePost({ variables: { id } });
      } catch (err) {
        console.error('Error deleting post:', err);
      }
    }
  };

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
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="bg-red-50 border border-red-200 rounded-lg p-6">
            <h2 className="text-xl font-semibold text-red-800 mb-2">
              Error Loading Post
            </h2>
            <p className="text-red-600">
              {error?.message || 'Post not found'}
            </p>
            <Link
              href="/posts"
              className="inline-block mt-4 text-blue-600 hover:text-blue-800"
            >
              ← Back to Posts
            </Link>
          </div>
        </div>
      </ProtectedRoute>
    );
  }

  const { post } = data;

  return (
    <ProtectedRoute>
      <div className="max-w-4xl mx-auto px-4 py-8">
        <Link
          href="/posts"
          className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-6"
        >
          <svg
            className="w-5 h-5 mr-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Back to Posts
        </Link>

        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            {post.title}
          </h1>

          {post.user && (
            <div className="flex items-center mb-6 pb-6 border-b">
              <div className="bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center">
                <span className="text-blue-600 font-semibold text-lg">
                  {post.user.name?.charAt(0).toUpperCase()}
                </span>
              </div>
              <div className="ml-4">
                <p className="font-semibold text-gray-900">{post.user.name}</p>
                <p className="text-sm text-gray-600">{post.user.email}</p>
              </div>
            </div>
          )}

          <div className="prose max-w-none mb-8">
            <p className="text-gray-700 text-lg leading-relaxed whitespace-pre-wrap">
              {post.body}
            </p>
          </div>

          <div className="flex gap-4 pt-6 border-t">
            <Link
              href={`/posts/${post.id}/edit`}
              className="flex-1 bg-blue-500 text-white text-center py-3 px-6 rounded-lg hover:bg-blue-600 font-semibold transition-colors"
            >
              Edit Post
            </Link>
            <button
              onClick={handleDelete}
              disabled={deleteLoading}
              className="flex-1 bg-red-500 text-white py-3 px-6 rounded-lg hover:bg-red-600 font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {deleteLoading ? 'Deleting...' : 'Delete Post'}
            </button>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}