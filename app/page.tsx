import { Suspense } from "react";
import { getPost } from "@/lib/supabase/server";

export default async function Home() {
  const { data: posts, error } = await getPost();

  return (
    <main>
      <Suspense fallback={<div className="text-center p-4 rounded-2xl bg-gray-700 animate-pulse" >Loading...</div>}>
        <h1>Home</h1>
        <ul>
          {posts?.map((post) => (
            <li key={post.id}>{post.content}</li>
          ))}
        </ul>
        {error && <p className="text-red-500">{error.message}</p>}
      </Suspense>
    </main>
  );
}
