export interface User {
    id: string;
    name: string;
    username: string;
    email: string;
    phone?: string;
    website?: string;
  }
  
  export interface Post {
    id: string;
    title: string;
    body: string;
    user?: User;
  }
  
  export interface PostsData {
    posts: {
      data: Post[];
      meta: {
        totalCount: number;
      };
    };
  }
  
  export interface PostData {
    post: Post;
  }
  
  export interface CreatePostInput {
    title: string;
    body: string;
  }
  
  export interface UpdatePostInput {
    id: string;
    title?: string;
    body?: string;
  }
  
  export interface DeletePostResponse {
    deletePost: boolean;
  }
  
  export interface PaginationOptions {
    page: number;
    limit: number;
  }
  
  export interface SearchOptions {
    query: string;
  }