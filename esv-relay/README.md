# ESV relay

A tiny Cloudflare Worker that lets the Bible Study Desk read the ESV with your own ESV key.

1. Create a free account at dash.cloudflare.com.
2. Workers & Pages → Create → Create Worker → name it `esv-relay` → Deploy.
3. Edit code → replace everything with `worker.js` from this folder → Deploy.
4. Settings → Variables and Secrets → Add → type **Secret**, name `ESV_KEY`, value = your ESV key → Deploy.
5. Copy the worker's address (like `https://esv-relay.yourname.workers.dev`) and paste it into the desk:
   Versions tab → ESV · through your own relay → Save.

The relay only answers requests from https://wakecares.github.io, asks for one chapter at a time, and keeps nothing.
