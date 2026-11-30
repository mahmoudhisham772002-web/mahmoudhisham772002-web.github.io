MAHMOUD HISHAM — PORTFOLIO WEBSITE
==================================

WHAT IS IN THIS FOLDER
  index.html   the whole site (one page, sections: Home, About, Skills, Experience, Projects, Education, Contact)
  styles.css   all styling and the responsive layout
  script.js    menu, scroll highlighting and the fade-in effect
  assets/Eng. Mahmoud Hisham - CV.pdf   the CV that the "Download CV" buttons serve

No build step and no internet connection are needed. Double-click index.html to open it in any browser.
Everything is local: no external fonts, scripts, images or trackers.

HOW TO EDIT THE TEXT
  Open index.html in any text editor (Notepad, VS Code, TextEdit).
  Each block starts with a comment such as:  <!-- ===== SECTION: EXPERIENCE ===== -->
  Change only the text between the tags. Do not delete the tags themselves.
  Then save and refresh the browser.

HOW TO ADD YOUR WORK SAMPLES (the dashed "Placeholder" boxes)
  1. Put the image in the assets folder, for example: assets/data-centre-layout.jpg
     (JPG or PNG, ideally 1600 px wide, under 500 KB each.)
  2. In index.html find the block for that project, for example:
       <div class="shot placeholder">
         ...
       </div>
  3. Replace that whole block with:
       <div class="shot">
         <img src="assets/data-centre-layout.jpg" alt="Data centre electrical layout">
       </div>
     Keep the class "shot" and remove the word "placeholder".
  4. Repeat for the other two projects.

HOW TO PUT IT ONLINE (free)
  A) Netlify Drop — https://app.netlify.com/drop
     Drag this folder (or the zip) onto the page. You get a live address in seconds.
     If you are not signed in, the address is password-protected until you claim it with a free account.
  B) GitHub Pages — https://github.com (needs a free account)
     Create a repository, upload these files, then Settings > Pages > deploy from the main branch.
     The address becomes https://<your-username>.github.io/<repository>/
  C) Cloudflare Pages — https://pages.cloudflare.com (needs a free account)
     "Upload assets", pick this folder, and it is published.

  All three are free for a site like this and all three let you attach your own domain later.

TO CONFIRM BEFORE PUBLISHING
  - The Afroo Egypt role is shown as "1 Nov 2026 – Present" (current) and Amer Vision Group as "1 Oct 2025 – 1 Oct 2026".
  - The CV PDF in assets is the current one; replace it with a newer CV whenever you update it.
