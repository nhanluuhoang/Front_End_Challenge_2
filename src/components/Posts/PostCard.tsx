'use client';

import Link from 'next/link';
import { Post } from '@/types';

interface PostCardProps {
  post: Post;
  onDelete?: (id: string) => void;
  isDeleting?: boolean;
}

export default function PostCard({ post, onDelete, isDeleting }: PostCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
      <h2 className="text-xl font-semibold text-gray-800 mb-2">
        {post.title}
      </h2>
      <p className="text-gray-600 mb-4 line-clamp-3">{post.body}</p>
      {post.user && (
        <p className="text-sm text-gray-500 mb-4">
          By {post.user.name} ({post.user.email})
        </p>
      )}
      <div className="flex space-x-3">
        <Link
          href={`/posts/${post.id}`}
          className="text-blue-600 hover:text-blue-800 font-medium text-sm"
        >
          View Details
        </Link>
        <Link
          href={`/posts/${post.id}/edit`}
          className="text-green-600 hover:text-green-800 font-medium text-sm"
        >
          Edit
        </Link>
        {onDelete && (
          <button
            onClick={() => onDelete(post.id)}
            disabled={isDeleting}
            className="text-red-600 hover:text-red-800 font-medium text-sm disabled:opacity-50"
          >
            {isDeleting ? 'Deleting...' : 'Delete'}
          </button>
        )}
      </div>
    </div>
  );
}