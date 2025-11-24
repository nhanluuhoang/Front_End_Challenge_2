'use client';

import { useState } from 'react';
import { useQuery, useMutation } from '@apollo/client';
import InfiniteScroll from 'react-infinite-scroll-component';
import { GET_POSTS } from '@/lib/graphql/queries';
import { DELETE_POST } from '@/lib/graphql/mutations';
import { PostsData } from '@/types';
import PostCard from './PostCard';
import SearchBar from './SearchBar';

export default function PostList() {
  const [page, setPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const limit = 10;

  const { data, loading, error, fetchMore, refetch } = useQuery<PostsData>(GET_POSTS, {
    variables: {
      options: {
        paginate: { page, limit },
      },
    },
  });

  const [deletePost, { loading: deleteLoading }] = useMutation(DELETE_POST, {
    onCompleted: () => {
      refetch();
    },
  });

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      try {
        await deletePost({ variables: { id } });
      } catch (err) {
        console.error('Error deleting post:', err);
        alert('Failed to delete post');
      }
    }
  };

  const handleSearch = (term: string) => {
    setSearchTerm(term);
    setPage(1);
    refetch({
      options: {
        paginate: { page: 1, limit },
      },
    });
  };

  const loadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    fetchMore({
      variables: {
        options: {
          paginate: { page: nextPage, limit },
        },
      },
    });
  };

  if (error) {
    return (
      <div className="text-center py-10">
        <p className="text-red-600">Error loading posts: {error.message}</p>
      </div>
    );
  }

  const posts = data?.posts.data || [];
  const totalCount = data?.posts.meta.totalCount || 0;
  const hasMore = posts.length < totalCount;

  const filteredPosts = searchTerm
    ? posts.filter(
        (post) =>
          post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          post.body.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : posts;

  return (
    <div>
      <SearchBar onSearch={handleSearch} />
      
      {loading && posts.length === 0 ? (
        <div className="flex justify-center py-10">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
        </div>
      ) : (
        <InfiniteScroll
          dataLength={filteredPosts.length}
          next={loadMore}
          hasMore={hasMore && !searchTerm}
          loader={
            <div className="text-center py-4">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-blue-500"></div>
            </div>
          }
          endMessage={
            <p className="text-center text-gray-500 py-4">
              No more posts to load
            </p>
          }
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPosts.map((post) => (
              <PostCard
                key={post.id}
                post={post}
                onDelete={handleDelete}
                isDeleting={deleteLoading}
              />
            ))}
          </div>
        </InfiniteScroll>
      )}
    </div>
  );
}