"use client";

import { useEffect, useState } from "react";

type Post = {
  id: string;
  message?: string;
  created_time: string;
  permalink_url: string;
  attachments?: {
    data?: Array<{
      media?: { image?: { src: string } };
      type: string;
    }>;
  };
};

export default function FacebookFeed() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/facebook-feed")
      .then((res) => res.json())
      .then((data) => {
        setPosts(data.data ?? []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <p>Chargement du feed…</p>;
  if (!posts.length) return <p>Aucun post à afficher.</p>;

  return (
    <div className="facebook-feed">
      {posts.map((post) => (
        <article key={post.id} className="facebook-post">
          {post.attachments?.data?.[0]?.media?.image?.src && (
            <img
              src={post.attachments.data[0].media.image.src}
              alt=""
            />
          )}
          {post.message && <p>{post.message}</p>}
          <a href={post.permalink_url} target="_blank" rel="noreferrer">
            Voir sur Facebook
          </a>
        </article>
      ))}
    </div>
  );
}