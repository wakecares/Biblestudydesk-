# Desk relay (ESV and sync)

A tiny Cloudflare Worker that lets the Bible Study Desk read the ESV with your own ESV key, and keeps your notes,
highlights, reading plan and settings in step between devices.

## First setup (ESV)

1. Create a free account at dash.cloudflare.com.
2. Workers & Pages → Create → Create Worker → name it `esv-relay` → Deploy.
3. Edit code → replace everything with `worker.js` from this folder → Deploy.
4. Settings → Variables and Secrets → Add → type **Secret**, name `ESV_KEY`, value = your ESV key → Deploy.
5. Copy the worker's address (like `https://esv-relay.yourname.workers.dev`) and paste it into the desk:
   Versions tab → ESV · through your own relay → Save.

## Adding sync (one time)

1. Storage & Databases → Workers KV → Create a namespace named `desk-sync`.
2. Workers & Pages → `esv-relay` → Settings → Bindings → Add → KV namespace. Variable name `SYNC`, namespace `desk-sync` → Save.
3. `esv-relay` → Edit code → replace everything with the latest `worker.js` (the desk's Settings → Sync has a
   “Copy the new relay code” button) → Deploy.
4. In the desk: Settings → Sync → Turn on sync. On your other devices: Settings → Sync → I have a sync code.

The relay only answers requests from https://wakecares.github.io. ESV requests are one chapter at a time and nothing
is kept. Sync data is locked in the browser with your sync code before it is sent, so Cloudflare stores only
scrambled text.
