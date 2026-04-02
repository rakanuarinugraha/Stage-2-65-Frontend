import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

type Post = {
  id: number;
  title: string;
};

function Home() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true);
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/posts");
        const data = await res.json();
        setPosts(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  return (
    <div className="p-5 space-y-4">
      <h1 className="text-2xl font-bold">Home Page</h1>

      {loading && <p>Loading...</p>}

      {posts.map((post) => (
        <Card key={post.id}>
          <CardContent className="p-4">
            <h2 className="text-lg font-semibold">{post.title}</h2>
            <Link to={`/post/${post.id}`}>
              <Button className="mt-2">Read More</Button>
            </Link>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export default Home;