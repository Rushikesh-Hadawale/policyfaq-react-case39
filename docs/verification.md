# Verification record

Browser: Chromium 158.0.8127.0. The checks ran against the Vite production build. The build and ESLint both completed successfully.

## Recorded interactions

1. 10 unique question/panel pairs across Claims (4), Renewal (3) and Coverage (3), initially closed.
2. Tab reached search, mode, both bulk controls and the first question in reading order.
3. Chromium accessibility tree and hidden panel checked before activation, after Enter and after Space.
4. Mouse toggling closes a previous answer in single-open mode and can close the last answer.
5. Space and Enter switched the checkbox. Turning single-open back on kept the first visible open item.
6. Keyboard Expand all opened 10 and switched to multi-open. Collapse all closed 10.
7. A padded, uppercase word found a question through its collapsed answer.
8. Filtered bulk actions affected only the matching questions in multi-open mode.
9. Whitespace restores all questions. An unmatched query shows the empty message and disables both bulk controls.
10. Expand all with one match preserved single-open and replaced a previously open non-match.
11. Arrow keys, Home and End moved focus across visible headers without toggling. Shift+Tab moved backwards.
12. No horizontal overflow at five viewport widths (320–1,360 px). Mobile keyboard focus and answer verified.

## Accessibility-tree evidence

The browser supplied the role, accessible name, expanded state and focus. The DOM supplied the hidden property. A full tree query checked whether the answer text was exposed.

Question: **How do I file a reimbursement claim?**

| Stage | AX role | AX expanded | AX focused | DOM hidden | Answer text in AX tree |
| --- | --- | --- | --- | --- | --- |
| Initially focused | button | false | true | true | false |
| After Enter | button | true | true | false | true |
| After Space | button | false | true | true | false |

[Read the recorded excerpts](accessibility-tree.json).

## Repeat the checks in a viva

1. Reload. Tab through search, the checkbox and both bulk buttons. Press Enter on the first question. Look for the focus ring and its answer. Press Space to close it.
2. Open two different questions with the checkbox checked. Only the second stays open. Uncheck the box and repeat. Both can remain open.
3. With a blank search, choose Expand all. Count ten open answers. Choose Collapse all. Repeat with a search for renewal to limit both actions to three matches.
4. Search for discharge, a word in one answer. Open the documents question. Replace the query with xyzzzz and read the empty state. Clear the search to restore the list.
5. Inspect the first button in Chrome DevTools under Elements > Accessibility. Read the computed expanded property before and after activation. Check the target ID and hidden attribute in Elements.
6. Shrink the browser to phone width. Search and open a question with the keyboard. Confirm that the answer wraps and the focus indicator remains visible.

## Live-edit rehearsal

A clean copy installed successfully with `npm ci`. With the Vite development server running, adding the member-card object changed the count from 10 to 11 and made it searchable. Restoring the file returned the count to 10. Changing the accent updated the heading colour immediately. Changing the initial checkbox state and reloading allowed two answers to remain open.
