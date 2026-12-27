---
title: Where Do You Put 1,117 Songs (4.9 GB) When the Serverless Function Caps at
  250 MB?
slug: musicfast-signed-url-1117
lang: en
article: https://changgi.archives.ai.kr/blog/en/posts/musicfast-signed-url-1117.html
image: https://changgi.archives.ai.kr/blog/og/musicfast-signed-url-en.png
status: drafted
generated_at: '2026-12-27T09:14:09+09:00'
---

1,117 songs, 4.9 GB of MP3, built for a serverless function that tops out at 250 MB. The function now returns a 302 header and Supabase Storage sends the bytes.

A 250 MB function bundle and a 4.5 MB response body cap leave no room for a 5 GB music catalog. The fix was to move the audio to object storage and gate every request with a signed URL.

What we built:
• Three buckets, 1,117 objects each: musicfast-audio (private, 4,919.5 MB), musicfast-previews (public, 375.7 MB, 42 s at 64 kbps), musicfast-covers (public, 80.7 MB, 640x640). Audio inside the function bundle: 0 B.
• Every request re-checks the session cookie. Entitled listeners get a 302 to a 900-second signed URL (120 seconds for downloads with an attachment filename); everyone else gets a 302 to the public 42-second preview. Supabase Storage answers Range requests with 206.
• Upload took 176.7 s for 1,064 tracks, 5,134 MB at 29 MB/s, 0 failures; storage verification passed 1,117/1,117. The build is live on musicfast.archives.ai.kr (health 0.2.0, 1,117 tracks, 15 free). The first live check caught the preview 302 cached at the edge and served to a signed-in listener; setting it to private, no-store fixed it.

When a serverless function cannot hold the bytes, keep the function small and let it hand out short-lived permission instead.

Full write-up (no paywall): https://changgi.archives.ai.kr/blog/en/posts/musicfast-signed-url-1117.html

#Supabase #Serverless #Vercel #SignedURL #Architecture
