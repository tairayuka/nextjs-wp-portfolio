// 特定の記事を1件だけ取得する関数
async function getPostDetail(id: string) {
  try {
    const res = await fetch('http://tofu-test.local/graphql', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        query: `
          query GetPost($id: ID!) {
            post(id: $id, idType: DATABASE_ID) {
              title
              content
              date
            }
          }
        `,
        variables: { id: id },
      }),
      cache: 'no-store',
    });

    const json = await res.json();
    return json.data.post;
  } catch (error) {
    console.error("記事の取得に失敗しました:", error);
    return null;
  }
}

// 画面を表示するメインの部品
export default async function PostDetailPage({ params }: { params: { id: string } }) {
  // URLの「[id]」の部分に入った数字（文字列）を読み取って記事を検索します
  const post = await getPostDetail(params.id);

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center space-y-4">
          <p className="text-gray-500">記事が見つかりませんでした。</p>
          <a href="/" className="text-indigo-600 hover:underline text-sm">トップページに戻る</a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans py-12">
      <main className="max-w-2xl mx-auto px-6 bg-white p-8 rounded-2xl shadow-sm border border-gray-100 space-y-6">
        
        {/* トップに戻るリンク */}
        <a href="/" className="text-sm font-medium text-indigo-600 hover:text-indigo-800 inline-flex items-center gap-1">
          ← 記事一覧に戻る
        </a>
        
        {/* 記事のコンテンツ */}
        <article className="space-y-6">
          <time className="text-sm text-gray-400">
            {new Date(post.date).toLocaleDateString('ja-JP')}
          </time>
          <h1 className="text-3xl font-bold text-gray-800 tracking-tight leading-tight">
            {post.title}
          </h1>
          <hr className="border-gray-100" />
          
          {/* WordPressの本文（HTML）をそのまま綺麗に表示する */}
          <div 
            className="text-gray-600 leading-relaxed space-y-4 prose max-w-none"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </article>
      </main>
    </div>
  );
}