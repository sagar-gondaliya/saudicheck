# Saudi Visa Document Checklist (Internal)

Internal web tool to look up **Saudi visa document checklists by country → city/mission → visa type**.

## Run locally

```bash
export PATH="$HOME/.local/node/bin:$PATH"   # if Node was installed to ~/.local/node
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://127.0.0.1:5173`).

## How to use

1. Search or pick the **country** (left panel).
2. Choose the **filing city / mission** (Delhi vs Mumbai, London vs Manchester, Dubai vs Abu Dhabi, etc.).
3. Choose the **visa type** (Work, Business, Family, Temporary Work, Iqama notes).
4. Tick documents as you collect them. Use **Copy checklist** or **Print** for the client file.

## Covered regions

USA, Canada, UK, UAE, Qatar, Bahrain, Kuwait, Oman, India, Pakistan (incl. Lahore routing), Bangladesh, Philippines, Sri Lanka, Nepal, Indonesia, Malaysia, Singapore, Hong Kong, China, Japan, South Korea, Thailand, Vietnam, Australia, New Zealand, Egypt, Jordan, Morocco, Tunisia, Algeria, Lebanon, Türkiye, South Africa, Nigeria, Kenya, Ghana, Ethiopia, Sudan, Uganda, Tanzania, and main European countries.

## PACC occupation sync

Occupation + Country of Residence lists are pulled from the same APIs used by [pacc.sa](https://pacc.sa/), twice daily at **09:00 and 13:00 Europe/London** (BST in summer, GMT in winter).

```bash
npm run sync:pacc              # one-off refresh now
npm run sync:pacc:watch        # keep running in a terminal for timed syncs
npm run sync:pacc:install      # macOS LaunchAgent (runs in background after login)
```

If the project is on GitHub, `.github/workflows/sync-pacc.yml` also syncs on that schedule.

## Important

Embassy/consulate rules change. This tool is a fast internal starting point based on embassy guidance, recruitment practice, and Hague Apostille rules (Saudi joined Dec 2022). Always reconfirm with the live mission/agent for that city before collecting originals.
