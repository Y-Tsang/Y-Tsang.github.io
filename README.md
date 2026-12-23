# Personal Website

This is a React personal website built with Create React App and Tailwind CSS.

## System Architecture

The app uses a simple page-based React structure:

- `src/App.js` defines the main routes and shared app shell.
- `src/data/` stores all site content. Most updates only touch this folder.
- `src/pages/` contains top-level pages such as Home, Projects, Vision, and Showcase.
- `src/components/layout/` contains the navigation, footer, and shared `PageShell` container.
- `src/components/sections/` contains the homepage sections.
- `src/components/ui/` contains shared UI components such as sections, project cards, and links.
- `src/config/theme.js` keeps shared Tailwind class tokens for layout, text, and link styles.
- `src/assets/` stores the avatar, logos, and photos.

## Updating Content

| Content | File |
| --- | --- |
| Bio, social links, openings, name | `src/data/profile.js` |
| Updates | `src/data/updates.js` |
| Service | `src/data/service.js` |
| Funding | `src/data/funding.js` |
| Vision page | `src/data/vision.js` |
| Showcase page | `src/data/showcase.js` |
| Co-author homepages | `src/data/people.js` |
| Project categories | `src/data/categories.js` |
| Projects figure scenes | `src/components/ui/intentScenes.js`, images in `src/assets/images/intent/` |
| Projects | `src/data/projects/<Project>/index.js` |

### Adding a Project

1. Copy `src/data/projects/_template` to a new folder, such as `src/data/projects/MyProject_2027`.
2. Put thumbnails, PDFs, and the venue logo in its `material/` folder and import them in `index.js`.
3. Fill in the fields. The project is picked up automatically.

| Field | Notes |
| --- | --- |
| `date` | `YYYY-MM`. Sorts projects from newest to oldest and sets the year group. |
| `selected` | `true` also shows the project on the homepage. |
| `categories` | One or more of `expression`, `negotiation`, `infrastructure`. Used by the interactive figure on the Projects page. |
| `name` | Optional system name, shown in italics before the title. |
| `title` | Title without the system name. |
| `authors` | Names in order. End a name with `*` for equal contribution. Links come from `people.js`. |
| `thumbnails` | One image, or several to rotate through. |
| `keywords`, `awards` | Optional lists of text. |
| `links` | Label and URL pairs. The thumbnail opens the first one. |
| `venue` | `name`, with optional `note` (such as `To Appear`), `fullName`, and `logo`. |

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in development mode at [http://localhost:3000](http://localhost:3000).

### `npm test`

Launches the test runner in interactive watch mode.

### `npm run build`

Builds the production app into the `build` folder.

### `npm run deploy`

Builds and deploys the site with `gh-pages`.

### `npm run eject`

Ejects the Create React App configuration. This is irreversible and usually unnecessary.
