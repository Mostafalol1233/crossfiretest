import { useQuery } from "@tanstack/react-query";
import type { Post } from "@shared/schema";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Eye } from "lucide-react";

export default function Home() {
  const { data: posts = [], isLoading } = useQuery<Post[]>({
    queryKey: ["/api/posts"],
  });

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-semibold" data-testid="text-loading">Loading...</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 py-8 md:px-8 md:py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2" data-testid="text-title">Welcome to the Blog</h1>
          <p className="text-muted-foreground" data-testid="text-subtitle">
            Discover articles, tutorials, and insights
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <Card key={post.id} className="hover-elevate" data-testid={`card-post-${post.id}`}>
              {post.image && (
                <div className="aspect-video w-full overflow-hidden rounded-t-md">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover"
                    data-testid={`img-post-${post.id}`}
                  />
                </div>
              )}
              <CardHeader>
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant="secondary" data-testid={`badge-category-${post.id}`}>
                    {post.category}
                  </Badge>
                  {post.featured && (
                    <Badge variant="default" data-testid={`badge-featured-${post.id}`}>
                      Featured
                    </Badge>
                  )}
                </div>
                <CardTitle data-testid={`text-post-title-${post.id}`}>{post.title}</CardTitle>
                <CardDescription data-testid={`text-post-summary-${post.id}`}>
                  {post.summary}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1" data-testid={`text-post-author-${post.id}`}>
                    <span>By {post.author}</span>
                  </div>
                  <div className="flex items-center gap-1" data-testid={`text-post-date-${post.id}`}>
                    <Calendar className="h-4 w-4" />
                    <span>{new Date(post.createdAt).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center gap-1" data-testid={`text-post-views-${post.id}`}>
                    <Eye className="h-4 w-4" />
                    <span>{post.views}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {posts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground" data-testid="text-no-posts">
              No posts yet. Create your first post!
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
