# Environments and setup

## Requirements

- Node.js 22.12 or newer (`node --version`), with npm.
- rclone with access to the asset store, for a presentation that has
  media ([DATA.md](../../DATA.md) says how to get access or set up a store
  of your own). The example presentation has none.
- For visual validation, a Chromium browser for Playwright:
  `npx playwright install chromium` once, or an installed Edge or Chrome
  used with `npm run capture -- <id> --channel msedge`.
- For recording a run-through (`npm run record`), ffmpeg on `PATH` and an
  installed Edge or Chrome ([recording](../implementation/recording.md)).

## Install

```bash
npm install
npm run assets -- pull --all    # media of the branch's presentations; needs the store
npm run check                   # every presentation loads and has its assets
npm test
npm run test:ui                 # needs Playwright's Chromium, or UI_TEST_BROWSER=msedge
```

One `npm install` at the repository root installs everything; presentations
have no packages of their own.

## Running

[Hosting](../implementation/hosting.md) describes local and live mode. In
short: `npm run dev -- <id>` presents one presentation with no server;
`npm run serve` runs the live gateway and needs `.env` (copy `.env.example`
and set `PRESENTER_PASSWORD`).

## Ports

| Port | Used by |
|---|---|
| 5173 | `npm run dev` (change with `--port`) |
| 4173 | `npm run preview` |
| 3000 | the live gateway (`PORT`) |
| 24678 and up | hot-reload sockets of the live gateway in development, one per presentation |

## A checkout in a synced folder

A checkout kept in a folder that Dropbox, OneDrive, or another sync client
watches needs two things that a checkout elsewhere does not.

Vite's dependency cache must be outside the folder. Vite writes it to
`node_modules/.vite/<id>`; the sync client opens each new file there to
upload it, the rename that finishes the cache fails (`EBUSY: resource busy
or locked` in the server's output), and the page stays blank. Name a
directory outside the synced folder, one per checkout, before any command
that runs Vite (`dev`, `build`, `serve`, `capture`, `check`):

```bash
export PRESENTATION_CACHE_DIR="$HOME/.cache/presentations/my-checkout"                # macOS, Linux, Git Bash
$env:PRESENTATION_CACHE_DIR = "$env:LOCALAPPDATA\presentations-cache\my-checkout"     # PowerShell
```

The installed packages are for one operating system. `npm install` on
Windows removes the macOS builds of the bundler and installs the Windows
ones, and the reverse: a folder that two operating systems share cannot
serve both from one `node_modules`. Give each person a clone of their own
and share the media through the asset store ([DATA.md](../../DATA.md)).

On Windows, Dropbox does not upload a file whose full path is 260
characters or longer unless long paths are enabled on the machine. A
presentation's `assets/` can hold such paths under a deep folder.

## Windows

The scripts run the same under PowerShell, cmd, and Git Bash
(`npm run ...`). Git stores text files with LF line endings
(`.gitattributes`).
