// WordPressからデータを取得する関数（URLはtofu-test.localに固定しています）
async function getWordPressPosts() {
  try {
    const res = await fetch('http://tofu-test.local/graphql', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        query: `
          query GetPosts {
            posts {
              nodes {
                databaseId
                title
                date
                excerpt
              }
            }
          }
        `,
      }),
      cache: 'no-store',
    });

    const json = await res.json();
    return json.data.posts.nodes;
  } catch (error) {
    console.error("WordPressからのデータ取得に失敗しました:", error);
    return [];
  }
}

export default async function Home() {
  const posts = await getWordPressPosts();

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      
      {/* 🌟 ヘッダー部分 */}
      <header className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold tracking-tight text-indigo-600">
            My Portfolio
          </h1>
          <nav className="space-x-6 text-sm font-medium text-gray-600">
            <a href="#about" className="hover:text-indigo-600 transition">About</a>
            <a href="#works" className="hover:text-indigo-600 transition">Works & Blog</a>
          </nav>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12 space-y-16">
        
        {/* 👤 自己紹介（About）セクション */}
        <section id="about" className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row gap-8 items-center">
          <div className="w-32 h-32 bg-indigo-100 rounded-full flex items-center justify-center text-4xl shadow-inner flex-shrink-0">
            🎓
          </div>
          <div className="space-y-4 text-center md:text-left">
            <h2 className="text-2xl font-bold text-gray-800">Hello, I'm Yuka</h2>
            <p className="text-gray-600 leading-relaxed">
              フロントエンドを中心に、アイディアを形にする活動をしています。現在同志社大学に在籍中。
              技術面は勉強中ですが、現在はセブ島に留学し、Web開発の基礎となるHTML/CSSや、バックエンドの重要な技術であるデータベース（MySQL）を中心に勉強しながら自学でNext.jsやWordPressを組み合わせた、速くてモダンなWebサイト制作に挑戦しています。わからない技術に直面しても、各種AIツールを柔軟かつ徹底的に駆使して自走・解決する力があります。
              現在はセブ島でITと言語を学びながら、最新技術をキャッチアップしています。能動的に動いてチームに貢献します。
            </p>
            <div className="flex justify-center md:justify-start gap-3">
              <span className="px-3 py-1 bg-indigo-50 text-indigo-700 text-xs font-semibold rounded-full">HTML</span>
              <span className="px-3 py-1 bg-indigo-50 text-indigo-700 text-xs font-semibold rounded-full">CSS</span>
              <span className="px-3 py-1 bg-indigo-50 text-indigo-700 text-xs font-semibold rounded-full">MySQL</span>
              <span className="px-3 py-1 bg-indigo-50 text-indigo-700 text-xs font-semibold rounded-full">Next.js</span>
              <span className="px-3 py-1 bg-blue-50 text-blue-700 text-xs font-semibold rounded-full">WordPress</span>
              
            </div>
          </div>
        </section>

        {/* 💼 制作実績・記事（Works & Blog）セクション */}
        <section id="works" className="space-y-6">
          <div className="flex items-center justify-between border-b pb-2">
            <h2 className="text-2xl font-bold text-gray-800">Works & Blog</h2>
            <span className="text-sm text-gray-500">WordPressから自動同期中</span>
          </div>

          {posts.length === 0 ? (
            <p className="text-gray-500 py-8 text-center">記事が見つかりませんでした。WordPressで新しい記事を投稿してみましょう！</p>
          ) : (
            <div className="grid gap-6 md:grid-cols-2">
              {posts.map((post: { databaseId: number; title: string; date: string; excerpt?: string }, index: number) => {
                // 日付を読みやすくフォーマット
                const formattedDate = post.date ? new Date(post.date).toLocaleDateString('ja-JP') : '';
                
                return (
                  <article 
                    key={index} 
                    className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between"
                  >
                    <div className="space-y-3">
                      {formattedDate && (
                        <time className="text-xs font-medium text-gray-400">{formattedDate}</time>
                      )}
                      <h3 className="text-lg font-bold text-gray-800 hover:text-indigo-600 transition line-clamp-2">
                        {post.title}
                      </h3>
                      {post.excerpt && (
                        <div 
                          className="text-sm text-gray-500 line-clamp-3 leading-relaxed"
                          dangerouslySetInnerHTML={{ __html: post.excerpt }}
                        />
                      )}
                    </div>
                    {/* ★ここが変更した「3.」の場所です！リンクタグ <a> になっています */}
                    <div className="pt-4 mt-auto">
                      <a 
                        href={`/posts/${post.databaseId}`} 
                        className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 inline-flex items-center gap-1"
                      >
                        記事を読む →
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

      </main>

      {/* 📜 フッター */}
      <footer className="bg-white border-t mt-20">
        <div className="max-w-4xl mx-auto px-6 py-6 text-center text-sm text-gray-400">
          &copy; {new Date().getFullYear()} Yuka's Portfolio. All rights reserved.
        </div>
      </footer>

    </div>
  );
}