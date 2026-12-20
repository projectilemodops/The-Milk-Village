# The Milk Village

Website for [milkvillage.ng](https://milkvillage.ng): a free WhatsApp community for pregnant women and new mums in Nigeria, with clear answers on breastfeeding and newborn care from doctors, and support from mums who understand.

## Pages

| Page | File |
|---|---|
| Home (/) | index.html |
| Learn | learn.html |
| The Village (WhatsApp rhythm and house rules) | village.html |
| Omugwo, by Village Sisters (concept, waitlist) | omugwo.html |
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

`vercel.json` turns on clean URLs, so pages live at /learn, /village and so on. The live build (`--live`) writes links without .html.

## Going live

See [SETUP.md](SETUP.md) for Netlify hosting, the milkvillage.ng domain and the Google Sheet connection.

Photos: Andrae Ricketts, Eibner Saliba and Luiza Braun on Unsplash.
