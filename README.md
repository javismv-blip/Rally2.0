# Rally 2.0 · Community outreach planner

[Open the live demo](https://rally-fieldbook.jayrxg.chatgpt.site/) · [Download the project](https://github.com/javismv-blip/Rally2.0/archive/refs/heads/main.zip)

Rally helps a neighborhood organizer turn meeting commitments into follow-ups, plan the next event and track who attended. The mobile interface supports English and Spanish, light and dark themes, and reduced motion.

## Try it in one minute

1. Open **Due today**, complete **Confirm rides to town hall** and watch the completed count change. **Done** lets you reopen a task.
2. Select **Calls** in the outreach chart to see the matching tasks. Switch between open and completed calls.
3. Under **Volunteers**, add a fictional contact and choose their availability.
4. Open **Events**, create a meeting with a venue and local time, and select **Take attendance**. Check in your volunteer, save, then look at their **Attended** count.
5. Select **ES** to switch to Spanish. Your own entries keep their original wording. **Reset demo** replaces all local records with fictional examples.

## Run locally

Download and extract the ZIP, then open `index.html` in a modern desktop browser. No build or dependencies are required. For consistent storage and service-worker support, run `python3 -m http.server 8000` from the extracted folder and visit http://localhost:8000/.

For offline use, open the hosted app or localhost while online. Wait for **Offline ready** before disconnecting. The service worker caches the app shell where supported. Direct file opening does not register a service worker. Clearing site data removes local records and the cache.

## Implementation and checks

- `index.html` contains the responsive layout, inline SVG artwork and JavaScript. Each event stores volunteer IDs. Participation totals are computed from the attendance lists, so correcting a check-in updates the profile automatically.
- `sw.js` fetches the latest app online and falls back to the cached page on network failure.
- Run `node --test planner.test.js` with Node 20+ to check filtering, sorting, participation, chart totals, migration and the offline fallback.

## Privacy and scope

Use fictional information only. Records stay in unencrypted browser storage on one device. This prototype does not synchronize devices, send messages, or provide team accounts. It uses local calendar dates and times. Before handling real volunteer data, a team would need consent, access controls, retention rules and secure storage.

Independent portfolio project developed with AI assistance. No affiliation with or endorsement by an employer.
