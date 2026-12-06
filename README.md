# Case Study No. 39 – POLICYFAQ – ACCESSIBLE FAQ ACCORDION FOR AN INSURANCE HELP PAGE

Full Stack Development – I · MCA

The insurer in the scenario has 30 FAQs on one long page. This implementation uses the 10 sample questions specified in the assignment, grouped into Claims (4), Renewal (3) and Coverage (3). A visitor can search by a word they remember and open just the answers they want to read. The insurance copy describes a fictional help page.

**Outcome.** A responsive React accordion that can be operated by mouse or keyboard. A visitor can search inside a closed answer, compare several answers or read one at a time.

## Screenshots

The first claim question has keyboard focus and one open answer. The violet outline marks the active button.

![Desktop view of the first claim question with a visible focus outline and its answer open](docs/desktop-focus.png)

The mobile example uses the answer-only search term `discharge`. It returns one question. The screenshot shows the focused question after pressing Enter.

<img src="docs/mobile-focus.png" width="320" alt="Mobile search result for discharge with the documents question focused and its answer visible" />

## Run on your laptop

Use Node.js 22.12 or newer in the 22.x line, or Node.js 24. Open the extracted `policyfaq` folder in your editor. Run these commands in its terminal, beside `package.json`.

```bash
npm ci
npm run dev
```

Open the Local URL printed by Vite. Save a file under `src/` to see the change in the browser. For the viva, install dependencies once while online. The development server and the artwork then work locally. Stop the server with Ctrl+C.

| Command | Use |
| --- | --- |
| `npm run lint` | Check the JavaScript and JSX. |
| `npm run build` | Create the production site in `dist/`. |
| `npm run preview` | Serve the production build locally after building. |

## Code map

This is the standard Vite React JavaScript starter with its normal entry point, scripts, ESLint and Vite configuration. The application runs in the browser. The case specifies a local data array.

| File | What to look at or change |
| --- | --- |
| `src/main.jsx` | The starter mounts the React app into the root DOM element. |
| `src/data/faqs.js` | Edit a question, an answer or a category. Give each new object a unique ID. |
| `src/App.jsx` | Search, open IDs, checkbox mode, bulk actions and their state changes. |
| `src/components/HelpHeader.jsx` | Page heading, artwork and search input. |
| `src/components/ReadingControls.jsx` | Mode checkbox and the two bulk buttons. |
| `src/components/FaqList.jsx` | Group matching questions, display the count and empty state, move keyboard focus. |
| `src/components/FaqItem.jsx` | The question button, answer panel and their accessible state. |
| `src/index.css` | Shared colours, typography, keyboard focus and base styles. |
| `src/App.css` | Page layout, controls, accordion and mobile rules. |
| `src/assets/`, `public/` | The local help-centre artwork and starter static assets. |
| `docs/` | Screenshots, browser checks and accessibility-tree evidence. |

## How the four tasks work

1. **Generate the markup.** Each object has an ID, category, question and answer. `FaqList` reads categories from the matching data. Each group's `.map()` renders a `FaqItem` with a stable key.
2. **Open and close.** `App` stores the IDs of open answers. Clicking an open question removes its ID. Opening a new one replaces the list in single-open mode or appends its ID in multi-open mode.
3. **Search as you type.** The search input updates `query` on every change. `filter()` checks both question and answer, ignoring case and outer spaces. Searching preserves open IDs. Empty categories disappear. An empty result displays **No matching questions**.
4. **Inspect accessibility.** Each question is a native button in a heading. Its `aria-controls` targets the answer's exact ID. `isOpen` drives both `aria-expanded={isOpen}` and `hidden={!isOpen}`. The saved browser evidence records the button state and whether its answer text was present in the accessibility tree.

**Tech info.** React and JavaScript generate the DOM. Native click and keyboard activation toggle questions. For optional arrow-key navigation, the list's key handler traverses the rendered DOM using `event.currentTarget.querySelectorAll('button[aria-controls]')`, then calls `.focus()` on a neighbouring header. React manages answer visibility.

### Keyboard and reading rules

| Action | Result |
| --- | --- |
| Tab / Shift+Tab | Move forwards or backwards through search, mode, bulk buttons and questions. A focus ring follows the active control. |
| Enter / Space on a button | Run its action once. Buttons supply native keyboard activation. |
| Space / Enter on the checkbox | Switch reading modes. The Enter handler complements native Space. |
| Type in search | Filter immediately. Spaces work as ordinary input. |
| Up / Down on a question | Move focus to the previous or next visible question, wrapping at the ends. |
| Home / End on a question | Focus the first or last visible question. |

**Design choice.** The page starts with all answers closed and “One answer at a time” checked. Expand all and Collapse all act on the current search results. Expanding several matches switches to multi-open and announces the change. Expanding one match keeps single-open if selected. Turning single-open back on keeps the first visible open answer in display order, or closes all if no visible answer was open. In multi-open mode, bulk actions preserve the open state of questions outside the filter.

## Analytical questions

**1. Why use a button instead of a clickable div?** A button already takes keyboard focus, exposes the button role and supports Enter and Space. On a plain div, a click handler supplies only the click behaviour. The developer would need to add focus, role and keyboard handling.

**2. How does a clicked question find its answer?** The item's click handler passes `faq.id` to `toggleQuestion`. For example, `claim-start` identifies one record. React checks whether that ID is in `openIds` and passes the result to that same item's panel. The button also has `aria-controls="answer-claim-start"`, which matches the panel's HTML ID. ARIA describes the relationship. The React handler performs the toggle.

**3. How does this compare with native details and summary?** A `<details>` element with a `<summary>` gives a basic disclosure built into the browser. Its `open` attribute represents visibility. Giving multiple details elements the same `name` supports exclusive opening in browsers that implement grouping. The React version explicitly connects button and panel, and shares state with live search, the reading-mode checkbox and both bulk actions. A native version would also need application logic for this complete set of controls.

## Verification

[Browser checks and steps to repeat them](docs/verification.md) · [Recorded accessibility-tree excerpts](docs/accessibility-tree.json)

To repeat Task 4 in Chrome, inspect the first question's **button** in Elements, open the **Accessibility** pane and find its computed **expanded** property. Return focus to the page and activate the same question. The property changes from false to true. The answer loses its hidden attribute. Activate again to see the reverse. If DevTools has taken keyboard focus, click the page or Tab back to the question before using Enter or Space.

## GitHub and LISA

Publish the contents of this folder in the root of a public GitHub repository. The repository front page should show this README with both screenshots. Exclude generated `node_modules/` and `dist/`, and keep the case-study screenshots in `docs/`. Open the repository URL while signed out to check that it is public, then submit that URL under Case Study No. 39 in LISA.

### Publish from a Mac with GitHub CLI

From this project folder, in a fresh extracted copy, use the following commands if you need to create a new public repository. Sign in to your own GitHub account when prompted. If you have already published the project, use the existing repository URL.

```bash
gh auth login
git init -b main
git add .
git commit -m "Add accessible React FAQ accordion"
gh repo create policyfaq-react-case39 --public --source=. --remote=origin --push
gh repo view --json url --jq .url
```

If you use GitHub Desktop, create a repository from this project folder, commit the files and choose **Publish repository**. Clear **Keep this code private** before publishing. The URL to submit is the repository front page.

## References

[W3C WAI accordion pattern](https://www.w3.org/WAI/ARIA/apg/patterns/accordion/) · [MDN details element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/details)
