import { NextResponse } from 'next/server';

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const topic = searchParams.get('topic') || 'market trends';

    console.log(`Fetching real Reddit threads for: "${topic}"...`);

    const redditUrl = `https://www.reddit.com/search.json?q=${encodeURIComponent(topic + " (issue OR struggle OR problem OR help OR annoying OR wish OR hate)")}&sort=relevance&t=month&limit=25`;
    
    const res = await fetch(redditUrl, {
      headers: {
        'User-Agent': `TrendingIdeasApp/2.0 (Market Intelligence for ${topic})`
      }
    });

    if (!res.ok) {
      throw new Error(`Reddit API returned status: ${res.status}`);
    }

    const json = await res.json();
    
    if (!json.data || !json.data.children) {
      throw new Error("Invalid format from Reddit API");
    }

    const rawPosts = json.data.children.map((child: any) => ({
      id: child.data.id,
      title: child.data.title,
      selftext: child.data.selftext || '',
      upvotes: child.data.ups || 0,
      comments: child.data.num_comments || 0,
      subreddit: child.data.subreddit,
      created_utc: child.data.created_utc,
      permalink: child.data.permalink,
      url: child.data.url,
    }));

    return NextResponse.json({ success: true, data: { reddit: rawPosts } });

  } catch (error: any) {
    console.error("Fetch Data Error:", error);
    return NextResponse.json({ success: false, error: 'Failed to fetch live data: ' + error.message }, { status: 500 });
  }
}
