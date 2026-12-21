# Setting up the live site

The site is hosted on Vercel at the-milk-village.vercel.app and updates by itself whenever the main branch on GitHub changes. Page addresses have no .html: /learn, /village, /omugwo, /market, /meeting, /about, /danger. Old .html links redirect to the clean address.

The Netlify steps in Part 2 and Part 3 are kept for reference only. For the domain on Vercel, open the project in Vercel, go to Settings > Domains, add milkvillage.ng and www.milkvillage.ng, and copy the DNS records Vercel shows into your domain provider's settings.

What's in this repository
- The website: index.html and the other .html pages, style.css, site.js, the logos and photos
- apps-script/Code.gs: the small script that sends form answers to your Google Sheet and emails each person a confirmation
- tools/build.py: rebuilds every page from one file, so the header and footer stay the same everywhere
- vercel.json: tells Vercel to serve pages without .html (milkvillage.ng/village, not /village.html)
- robots.txt, sitemap.xml: help Google find the site
- 404.html: the page people see if a link is broken

There are four parts. Do Part 2 first, then Part 1, then Part 3. It takes about an hour.


## PART 1. CONNECT THE FORMS TO A GOOGLE SHEET (15 minutes)

1. Go to sheets.google.com and create a new blank sheet. Name it "Milk Village website forms".
2. In the sheet, click Extensions > Apps Script.
3. Delete everything in the editor. Open apps-script/Code.gs from this repository, copy all of it, and paste it in. Click Save.
4. Click Deploy > New deployment. Click the gear icon next to "Select type" and choose "Web app".
   - Description: Milk Village forms
   - Execute as: Me
   - Who has access: Anyone
   Click Deploy. Google will ask you to authorise it, including permission to send email as you. Choose your account, click Advanced, then "Go to ... (unsafe)", then Allow. (It says unsafe only because you wrote the script yourself and Google hasn't reviewed it.)
5. Copy the "Web app URL". It ends in /exec.
6. On GitHub, open site.js and click the pencil icon to edit it. Near the top, find this line:
     const SHEET_URL='';
   Paste your URL between the two quote marks, like this:
     const SHEET_URL='https://script.google.com/macros/s/AKfy.../exec';
   Click Commit changes. If the site is already on Netlify, it updates by itself.

When someone fills a form, a new row appears in your sheet. If they gave an email address, they get a thank-you email at once, and the last column of the row says "sent", "no email given" or why it failed. Each form gets its own tab: meeting, omugwo, market-mums and market-business. The tabs appear the first time each form is used.
Once SHEET_URL is filled in, the "Draft site: answers are not saved yet" lines disappear by themselves.


### Confirmation emails

- The emails go out from the Google account that owns the sheet, under the name "The Milk Village". Replies go to milkvillage.ng@gmail.com, so set that inbox up first, or change REPLY_TO at the top of the script.
- To see a sample, choose testEmail in the function menu at the top of the Apps Script editor and click Run. A test email lands in your own inbox.
- Google allows about 100 emails a day on a free Gmail account and about 1,500 a day on Google Workspace. Past that, the row says "failed" and the form answer is still saved.
- To change the wording, edit the text inside buildEmail in the script, then use Deploy > Manage deployments > pencil icon > Version: New version > Deploy. This keeps the same web app URL.
- To pause all emails, set SEND_EMAILS to false and deploy a new version.
- When the meeting date is fixed, update MEETING_WHEN at the top of the script.

## PART 2. PUT THE SITE ON NETLIFY, CONNECTED TO GITHUB (10 minutes)

1. Go to app.netlify.com and sign up free with your GitHub account.
2. Click Add new project > Import an existing project > GitHub, and pick projectilemodops/The-Milk-Village.
3. Leave the build command empty and set the publish directory to "/" (the top of the repository). Click Deploy.
4. Netlify gives the site an address like random-name-123.netlify.app. Open it and check every page.
5. Rename it: Project configuration > Change project name > milkvillage (if it's free).

From now on, every change saved to the main branch on GitHub goes live by itself within a minute.

## PART 3. CONNECT milkvillage.ng (10 minutes, then up to 24 hours to take effect)

1. In Netlify, open the site, go to Domain management > Add a domain, and type milkvillage.ng.
   When Netlify offers Netlify DNS, choose the option to keep your current DNS provider (external DNS).
2. Log in to the company where you bought milkvillage.ng and open its DNS settings. Add these two records:

     Type    Host / Name    Value
     A       @              75.2.60.5
     CNAME   www            your-site-name.netlify.app   (use your real Netlify address)

   Delete any other A record on @ and any other record on www.
3. Back in Netlify, set www.milkvillage.ng as the primary domain. Netlify recommends www when DNS stays with another provider.
4. Wait. When Netlify shows the domain as verified, go to Domain management > HTTPS and click Verify DNS configuration. Netlify then adds the padlock (free certificate) for you.


## PART 4. BEFORE YOU SHARE THE LINK

[ ] Fill in a test answer on all four forms and check the rows reach your sheet
[ ] Tap every "Join the Village" button and check it opens the WhatsApp community
[ ] Add the first meeting date to meeting.html once it's fixed
[ ] Add Dr Fikayo's photo on about.html (it still says "Photo of Dr Fikayo goes here")
[ ] Set up the milkvillage.ng@gmail.com email, or change the address in the footer
[ ] Ask a doctor on the panel to read the Danger signs page once more
[ ] Read the Omugwo and Village Market pages and change any detail that doesn't match your plan

Privacy: the sheet holds people's names and WhatsApp numbers. Share it only with the admins who need it, and don't forward it.

Text changes: edit the page on GitHub, or ask Claude to change it and commit to this repository.
