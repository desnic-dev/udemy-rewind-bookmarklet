Udemy Rewind 5s Fix (Bookmarklet)
================================

Temporary bookmarklet to rewind videos by 5 seconds on Udemy, for users affected by recent playback issues.

Features
--------

- Rewind active Udemy video by 5 seconds
- Ctrl + Left Click anywhere on the page
- Left Arrow key (unless you're typing in a field)
- Visual feedback popup: "⏮ -5s"

How to Install the Bookmarklet
------------------------------

1. Create a new browser bookmark.
2. Name it something like: Udemy Rewind 5s
3. Paste the contents of "udemy-rewind.min.js" into the URL field.
   It should start with: javascript:(function(){...

How to Use It
-------------

- Go to any Udemy video page.
- Click on the Bookmarklet you created.
- Press Left Arrow to rewind 5 seconds.
- Or use Ctrl + Left Click anywhere on the page.
- A popup will appear to confirm the rewind.

Note: Does nothing if no video is found or if you're typing in a form/input.

Files in this Repo
------------------

- udemy-rewind.js     -- Readable version with comments and structure
- udemy-rewind.min.js -- Minified bookmarklet code to copy/paste
- README.txt          -- This file
- LICENSE.txt         -- MIT License terms for reuse/distribution

Author
------

Desnic  
Licensed under the MIT License

Disclaimer
----------

This is a temporary workaround. Udemy may fix the underlying issue at any time, which could render this bookmarklet unnecessary or broken.
