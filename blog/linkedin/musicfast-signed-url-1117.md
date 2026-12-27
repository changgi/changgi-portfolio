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

On Dec 27 the catalog went live at musicfast.archives.ai.kr (version 0.2.0), moved out of a private-audio folder into three Supabase Storage buckets.

👉 Buckets, 1,117 objects each: musicfast-audio (private, 4,919.5 MB), musicfast-previews (public, 375.7 MB, 42 s at 64 kbps), musicfast-covers (public, 80.7 MB, 640x640). Audio in the function bundle: 0 B. Upload: 176.7 s for 1,064 tracks at 29 MB/s, 0 failures; verification 1,117/1,117.

👉 Each request re-checks the session cookie. Entitled listeners get a 302 to a 900-second signed URL (120 s for downloads); everyone else gets the 42-second preview. Range requests return 206. Live: anonymous 0002 preview 206, free 0001 full 206 over 4,326,656 B.

👉 The live check caught a bug the local smoke could not see: the preview 302 carried Cache-Control: public, max-age=3600, so Vercel's edge cache answered a signed-in listener with the preview. Private, no-store (commit 3b9f2f0) fixed it; signed-in 0002 gets full, 206 over 3,961,472 B.

🔗 Full post: https://changgi.archives.ai.kr/blog/en/posts/musicfast-signed-url-1117.html
🔗 Korean edition: https://changgi.archives.ai.kr/blog/posts/musicfast-signed-url-1117.html
🔗 musicfast (live): https://musicfast.archives.ai.kr

#Supabase #Serverless #Vercel #SignedURL #Architecture
