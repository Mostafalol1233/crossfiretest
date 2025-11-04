import type { Post, InsertPost, Comment, InsertComment } from "@shared/schema";

export interface IStorage {
  // Posts
  getAllPosts(): Promise<Post[]>;
  getPostById(id: string): Promise<Post | undefined>;
  createPost(post: InsertPost): Promise<Post>;
  updatePost(id: string, post: Partial<InsertPost>): Promise<Post>;
  deletePost(id: string): Promise<void>;

  // Comments
  getCommentsByPostId(postId: string): Promise<Comment[]>;
  createComment(comment: InsertComment): Promise<Comment>;
  deleteComment(id: string): Promise<void>;
}

class MemStorage implements IStorage {
  private posts: Map<string, Post> = new Map();
  private comments: Map<string, Comment> = new Map();

  constructor() {
    this.seedData();
  }

  private seedData() {
    const samplePost: Post = {
      id: "1",
      title: "Welcome to Your Blog",
      content: `# Welcome to Your Blog

This is your first blog post! You can create, edit, and manage posts through the admin interface.

## Getting Started

1. Create new posts
2. Organize by categories
3. Engage with readers through comments

Start building your content today!`,
      summary: "Your first blog post - learn how to get started with creating and managing content on your new blog platform.",
      image: null,
      category: "Getting Started",
      author: "Admin",
      views: 42,
      featured: true,
      createdAt: new Date(),
    };

    this.posts.set(samplePost.id, samplePost);
  }

  // Posts
  async getAllPosts(): Promise<Post[]> {
    return Array.from(this.posts.values()).sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
    );
  }

  async getPostById(id: string): Promise<Post | undefined> {
    return this.posts.get(id);
  }

  async createPost(post: InsertPost): Promise<Post> {
    const newPost: Post = {
      id: crypto.randomUUID(),
      views: 0,
      createdAt: new Date(),
      ...post,
    };
    this.posts.set(newPost.id, newPost);
    return newPost;
  }

  async updatePost(id: string, post: Partial<InsertPost>): Promise<Post> {
    const existing = this.posts.get(id);
    if (!existing) {
      throw new Error("Post not found");
    }
    const updated: Post = { ...existing, ...post };
    this.posts.set(id, updated);
    return updated;
  }

  async deletePost(id: string): Promise<void> {
    this.posts.delete(id);
    const postComments = Array.from(this.comments.values()).filter(
      (c) => c.postId === id
    );
    postComments.forEach((c) => this.comments.delete(c.id));
  }

  // Comments
  async getCommentsByPostId(postId: string): Promise<Comment[]> {
    return Array.from(this.comments.values())
      .filter((c) => c.postId === postId)
      .sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime());
  }

  async createComment(comment: InsertComment): Promise<Comment> {
    const newComment: Comment = {
      id: crypto.randomUUID(),
      createdAt: new Date(),
      ...comment,
    };
    this.comments.set(newComment.id, newComment);
    return newComment;
  }

  async deleteComment(id: string): Promise<void> {
    this.comments.delete(id);
  }
}

export const storage = new MemStorage();
