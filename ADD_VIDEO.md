# Adding a video to the Ember & Icon website

The video list lives in **videos.json**, and the written guides live in
/workspace/emberandicon-seo/episodes_data.py. The home page and Watch page are generated as plain HTML
(the full catalog displays even with JavaScript turned off), so adding a video means updating the data
and re-running the two build scripts.

## When to add a video

Add a video **only after it is approved AND posted Public on YouTube**. Never add a video that is
still READY, pending, private, unlisted, scheduled, or only on another platform.

## Steps

1. Get the YouTube video ID (the 11-character code in the video's link).
2. Add the episode to /workspace/emberandicon-seo/episodes_data.py (slug, title, lead, body, takeaways, FAQ,
   sources, related) and its upload date and duration to yt_meta.json.
3. Put a clean, subtitle-free 9:16 thumbnail at assets/thumbs/epNN.jpg (a still frame from the episode's stills folder,
   never a frame with burned-in subtitles).
4. Add one line at the top of "videos" in videos.json (newest first), with the series ID
   (everyday, saints or nativity).
5. Run, in order:

   python3 /workspace/emberandicon-seo/build_pages_1212.py   (guides, episodes index, sitemap, feed)
   python3 /workspace/emberandicon-seo/build_home_1212.py    (home page and Watch page catalog)

6. Check videos.json, feed.xml and sitemap.xml are valid, then preview locally:

   cd /workspace/site-emberandicon && python3 -m http.server 8080

7. Publish: commit and push (GitHub Pages redeploys by itself), then submit the new URLs via IndexNow.

## Adding a new series or playlist

Add one line under "series" in videos.json with an id, a name and an optional youtubePlaylist ID, then use that
id as the series for videos in it.

## Rules for site text

- No personal information about the channel owner, and no parish, priest or location names.
- Never use the word "kids" or the plural of "family" in site text. Say "parishes, Sunday schools and homeschoolers",
  or "anyone curious about the faith".
- No comment sections and no trackers beyond the existing privacy-friendly counter.
- Only the channel's own artwork. Never a frame with burned-in subtitles.
- Church dates follow the Julian (Old) Calendar, civil dates in parentheses.
