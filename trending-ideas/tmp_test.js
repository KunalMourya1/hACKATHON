const fetch = require('node-fetch'); // Or just global fetch if Node >= 18

async function testReddit() {
  try {
    const res = await fetch('https://www.reddit.com/r/fitness/top.json?limit=5', {
      headers: { 'User-Agent': 'TrendingIdeasApp/1.0 by YourUsername' }
    });
    const data = await res.json();
    console.log("Success! Extracted titles:");
    data.data.children.forEach(post => console.log(post.data.title));
  } catch (err) {
    console.error("Error:", err);
  }
}

testReddit();
