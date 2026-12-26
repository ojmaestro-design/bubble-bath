# Bubble Bath

A word game: join the bubbles that belong together, and the group pops. No timer, no score, no losing.

## Put it online
1. Repo **Settings > Pages**.
2. Under "Build and deployment", choose **Deploy from a branch**, then **main** and **/ (root)**, and save.
3. After a minute or two the link appears on that page.
4. On the iPad, open the link in Safari, tap Share, then **Add to Home Screen**.

## Add topics for every device
Edit `topics.txt`. A line starting with `#` names a topic. Each line under it is one group:

    # Space
    Rocky planets: Mercury, Venus, Earth, Mars

Devices pick up the change next time they open the game online. This file is public.

Topics made inside the game stay on that device. Use **Save topics to a file** and **Load topics from a file** to back them up or move them. Files use the same layout as `topics.txt`.
