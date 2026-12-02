# pushello

Command-line access to your push notification projects on
[app.pushello.com](https://app.pushello.com): list, create and update
projects, and upload a project's Firebase credentials.

[Pushello](https://www.pushello.com) sends push notifications to iOS,
Android, Windows and web browsers with one REST API.

## Install

```bash
npm install -g pushello   # global install
npx pushello --help       # or run without installing
```

Requires Node.js 18 or newer.

## Quick start

```bash
pushello login                     # sign in through the browser
pushello projects list             # your projects with their ids
pushello projects create "My app"  # a new project, with its own Web Push keys
```

## Authentication

```bash
pushello login            # opens app.pushello.com in this computer's browser
pushello login --device   # approve a one-time code from a phone or another computer
pushello logout
```

`pushello login --device` suits a remote desktop, an SSH session or a server:
it prints a link, a QR code and a code to approve on any device where you are
signed in to Pushello.

## Commands

```bash
pushello projects list
pushello projects get [projectIdOrName]       # raw JSON, one project or all
pushello projects create <name>
pushello projects update <projectIdOrName> --color-primary <hex> --color-secondary <hex>
pushello credentials fcm <projectIdOrName> <path-to-service-account.json>
```

`credentials fcm` uploads a Firebase service account (the Admin SDK private
key JSON) so the project can deliver to Android. Credentials are stored apart
from the project and never returned by the API.

## Sending notifications

Notifications are sent from your server, not from this CLI: use
[`@pushello/node`](https://www.npmjs.com/package/@pushello/node) or the REST
API with an API key that has the `notifications:write` scope. Register
browsers with [`@pushello/js`](https://www.npmjs.com/package/@pushello/js).
See the [developer guide](https://www.pushello.com/developers/).

## License

Apache-2.0
