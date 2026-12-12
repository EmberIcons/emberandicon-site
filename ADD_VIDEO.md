# Adding a video to the Ember & Icon website

The whole video list lives in **one file: `videos.json`**. Adding a video is a one-line edit.
No build step is needed: save the file, upload or commit the folder, and the site updates.

## When to add a video

Add a video **only after it is approved AND posted Public on YouTube**. Never add a video that is
still READY, pending, private, unlisted, scheduled, or only on another platform.

## Steps

1. Get the YouTube video ID. It is the 11-character code in the video's link:
   - `https://www.youtube.com/shorts/`**`maCPExEv9AQ`** → ID is `maCPExEv9AQ`
   - `https://youtu.be/`**`maCPExEv9AQ`** → ID is `maCPExEv9AQ`

2. Open `videos.json`. Under `"videos"`, add one line **at the top of the list** (newest first):

   ```json
   { "id": "XXXXXXXXXXX", "title": "Video Title Without #shorts", "series": "everyday", "episode": 18 },
   ```

   - `id`: the YouTube video ID.
   - `title`: the video's title (leave off the "#shorts" tag).
   - `series`: one of the series IDs listed under `"series"`:
     - `everyday` = Everyday Orthodoxy
     - `saints` = Saints of the Church
     - `nativity` = Feasts & Fasts: The Nativity Season
     - If you use a series ID that isn't listed, the video appears under "More videos".
   - `episode`: the episode number (for reference only; not shown on the site). Optional.

   **Commas matter:** every line ends with a comma except the last line in the list.
   So when you add a new line at the top, make sure the line below it still has its comma,
   and the new top line has a comma too.

3. Check the file is still valid JSON (optional):

   ```bash
   python3 -m json.tool videos.json > /dev/null && echo "videos.json is OK"
   ```

4. Preview locally (optional):

   ```bash
   cd /workspace/site-emberandicon && python3 -m http.server 8080
   ```

   Then open http://localhost:8080/ and http://localhost:8080/watch.html.

5. Publish: upload the changed `videos.json` (GitHub Pages: commit and push; the site redeploys by itself).

## Adding a new series or playlist

Add one line under `"series"` in `videos.json`:

```json
{ "id": "lent", "name": "Great Lent & Pascha", "youtubePlaylist": "PLAYLIST_ID" }
```

The playlist ID is the `list=` value in the playlist link. `youtubePlaylist` is optional.
Then use that `id` as the `series` for videos in it.

## Removing a video

Delete its line from `videos.json` (if it was the last line, remove the comma from the new last line).

## Rules for site text

- No personal information about the channel owner, and no parish, priest or location names.
- Never use the words "kids" or "families".
- No comment sections, analytics or trackers.
- Do not add outside images; the only image is the channel's own avatar.

## Written episode pages (SEO)

Each published video also gets a written page in `episodes/` (summary, takeaways, Q&A, YouTube embed).
Content lives in `/workspace/emberandicon-seo/episodes_data.py`; run `python3 /workspace/emberandicon-seo/build.py`
only after restoring pages from git (the script edits index/watch/about once). After pushing, submit new URLs via IndexNow
(key file in the site root). Old Calendar / ancient Fathers only; no "kids"/"families" wording; no personal info.
