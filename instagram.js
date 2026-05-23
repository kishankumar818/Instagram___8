// api/instagram.js

export default async function handler(req, res) {

  const url = req.query.url;

  if (!url) {
    return res.status(400).json({
      status: false,
      message: "Instagram Reel URL required"
    });
  }

  try {

    // Instagram public embed API
    const api = `https://www.instagram.com/oembed/?url=${encodeURIComponent(url)}`;

    const response = await fetch(api);
    const data = await response.json();

    return res.status(200).json({
      status: true,
      title: data.title,
      author: data.author_name,
      thumbnail: data.thumbnail_url,
      reel_url: url
    });

  } catch (err) {

    return res.status(500).json({
      status: false,
      message: err.message
    });

  }
}