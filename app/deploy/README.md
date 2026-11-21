# Hosting Second Look

One small Linux machine is enough: the three services, SQLite and the
photographs all live on it. What you need before you start:

- a machine volunteers' phones can reach, and a DNS name pointing at it
  (the phones need HTTPS, and a certificate needs a name);
- Node 22.9 or later, and [Caddy](https://caddyserver.com) for TLS;
- an OpenAI key, a Browser Use key, and an access code you make up.

The steps below put the code in `/opt/second-look/app` and the data in
`/var/lib/second-look`, and run everything as a user named `secondlook`.

## First time

    sudo useradd --system --home /opt/second-look secondlook
    sudo mkdir -p /opt/second-look/app /var/lib/second-look
    sudo chown -R secondlook: /opt/second-look /var/lib/second-look

Copy this folder (`app/`) to `/opt/second-look/app`, without `node_modules`,
`.data` and `.env`. Then, as `secondlook`, in `/opt/second-look/app`:

    corepack pnpm install --frozen-lockfile
    corepack pnpm build
    cp .env.example .env        # fill in the two keys and ACCESS_CODE
    chmod 600 .env

Start it, and put Caddy in front:

    sudo cp deploy/second-look.service /etc/systemd/system/
    sudo systemctl daemon-reload
    sudo systemctl enable --now second-look
    sudo cp deploy/Caddyfile /etc/caddy/Caddyfile      # set SECOND_LOOK_DOMAIN first
    sudo systemctl reload caddy

`journalctl -u second-look -f` should show the API listening with "access
code required", the worker running, and "BookFinder: ready". Open the name on
a phone: it asks for the access code once, then shows the capture screen.

## Updating

Copy the new code over the old (again without `node_modules`, `.data`,
`.env`), then:

    corepack pnpm install --frozen-lockfile && corepack pnpm build
    sudo systemctl restart second-look

A book that was being priced when the service stopped is picked up where it
left off. A refitted policy arrives as `packages/policy/policy.json` with the
code; nothing else has to change.

## What to back up

`/var/lib/second-look`: `second-look.sqlite` (every book, what each source
said, every verdict) and `storage/` (the photographs). Copy the directory
while the service is stopped, or use `sqlite3 second-look.sqlite ".backup
copy.sqlite"` while it runs.

## Changing the access code

Edit `ACCESS_CODE` in `.env` and restart the service. Every phone is signed
out and asks for the new code. Photographs taken meanwhile stay on the phones
and upload after sign-in.

## What this setup does not do

- There are no accounts: everyone with the code can see and correct every
  book. The record does not say who priced what.
- The API keys are spent by whoever has the code. Set a spending limit on
  both keys.
- One machine, one disk. If it is lost between backups, so is the record.
