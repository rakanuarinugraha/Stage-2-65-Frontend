import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

type Post = {
  id: number;
  title: string;
  body: string;
};

type Params = {
  id: string;
};

function PostDetail() {
  const { id } = useParams<Params>();
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchPost = async () => {
      setLoading(true);
      try {
        const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
        const data = await res.json();
        setPost(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [id]);

  return (
    <div className="p-5">
      <h1 className="text-2xl font-bold">Post Detail</h1>
      {loading && <p>Loading...</p>}
      {post && (
        <div className="mt-4">
          <h2 className="text-xl font-semibold">{post.title}</h2>
          <p className="mt-2">{post.body}</p>
        </div>
      )}
    </div>
  );
}

export default PostDetail;