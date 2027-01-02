# The Milk Village

Website for [themilkvillage.ng](https://www.themilkvillage.ng): a free WhatsApp community for women at every stage of motherhood in Nigeria, with clear answers from doctors and support from women who understand.

## Pages

| Page | File |
|---|---|
| Home (/) | index.html |
| Learn | learn.html |
| The Village (WhatsApp rhythm and house rules) | village.html |
| Omugwo, by Village Sisters (concept, waitlist) | omugwo.html |
| Antenatal sessions and the Milk Village app (concept, waitlist) | antenatal.html |
| Village Market (concept, waitlists for mums and businesses) | market.html |
| First Milk Village Meeting (registration, Bring a Sister) | meeting.html |
| About | about.html |
| Danger signs in young babies | danger.html |

## Settings

Two lines at the top of `site.js`:

- `WA`: the WhatsApp community invite link used by every "Join the Village" button
- `SHEET_URL`: the Google Apps Script web app that saves form answers to a Google Sheet (see `apps-script/Code.gs`)

## Editing

The pages share one header and footer. To change text across pages, edit `tools/build.py` and run it from the top of the repository:

```
python3 tools/build.py --live
```

Small text fixes can also be made straight in the .html files.

## Clean addresses

Netlify serves each page at its clean address (/learn, /village and so on). The live build (`--live`) writes links without .html. `vercel.json` is left over from the old Vercel project.

## Going live

See [SETUP.md](SETUP.md) for Netlify hosting, the themilkvillage.ng domain on WhoGoHost and the Google Sheet connection.

## Dr Fikayo's assistant

The help button at the bottom of every page (in `site.js`) is a booking assistant: it books personal consultations with Dr Fikayo and antenatal sessions, and points people to the right page. It does not give health advice; health questions are redirected to a consultation, and danger words show a go-to-hospital message before any AI reply. It only works when the site is opened inside Claude. On the live site it sends people to the WhatsApp village and the antenatal waitlist. Answering everyone needs a server function and an AI API key.

Photos: Andrae Ricketts, Eibner Saliba and Luiza Braun on Unsplash.
