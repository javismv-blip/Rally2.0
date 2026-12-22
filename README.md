# Rally | Outreach planner

A mobile-first web prototype for grassroots organizers. After a neighborhood meeting, an organizer can record who needs a follow-up, how to reach them and when to act.

## Try it

Open index.html in a modern browser. For consistent storage, serve this folder with `python3 -m http.server 8000` and open http://localhost:8000.

1. Choose **Due today** and complete **Confirm rides to town hall**.
2. Open **Done** and use the arrow to reopen the task.
3. Add a follow-up, change its date and refresh. The edit should persist if browser storage is enabled.
4. **Reset demo** restores the four examples and clears your edits.

## Design

All HTML, CSS, SVG and JavaScript are in one file. No build or API keys. The day function uses local calendar dates so a late-night task stays on the intended day. The visible function sorts a filtered copy so switching tabs leaves the underlying records intact. The render function writes user input using textContent.

Run `node --test planner.test.js` with Node 20+ to test filtering and sorting.

## Scope

Use fictional data only. Browser storage is local, unencrypted and can be cleared. There are no accounts, team sync, outgoing messages or automated reminders. Before piloting with real organizers, validate the workflow with them and design authenticated access, consent and deletion controls.

This independent portfolio prototype was created with AI assistance. It is unaffiliated with any employer.
