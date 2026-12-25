<div align="center">

<a href="https://github.com/Dhie-boop/osj-website">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="public/osj-logo-dark.webp">
    <img src="public/osj-logo.webp" alt="Open Source Juba" width="420">
  </picture>
</a>

<br><br>

<!-- Zulip badge: put the real address in this link, then paste it after the stars badge below.
[![Zulip chat](https://img.shields.io/badge/Zulip-join_the_chat-1f2e4a?logo=zulip&logoColor=white)](https://YOUR-ORGANISATION.zulipchat.com)
-->

[![Star this repository on GitHub](https://img.shields.io/github/stars/Dhie-boop/osj-website?style=flat&logo=github&label=Star%20this%20repo&color=1f2e4a)](https://github.com/login?return_to=%2FDhie-boop%2Fosj-website) [![Licence: MIT](https://img.shields.io/badge/Licence-MIT-1f2e4a)](LICENSE) [![Pull requests welcome](https://img.shields.io/badge/Pull_requests-welcome-1f2e4a)](CONTRIBUTING.md)

**Build Together. Contribute Globally.**

The website of Open Source Juba, a proposed community initiative that helps developers, students and young innovators in South Sudan to learn, collaborate and contribute to open source.

[Quick start](#quick-start) · [Contributing](CONTRIBUTING.md) · [Code of Conduct](CODE_OF_CONDUCT.md) · [Security](SECURITY.md)

</div>

This repository holds the public website of Open Source Juba. It introduces the community and its proposed programmes, and teaches the open-source workflow through interactive demonstrations.

- **Developer workspace:** a simulated code editor and terminal to explore safely in the browser.
- **Contribution journey:** a step-by-step walk from finding an issue to a merged pull request.
- **Git branch graph:** select a commit to see how branches come together.
- **Light and dark themes:** follows the device setting, with a toggle in the header.
- **Honest content:** nothing is presented as real until it is. Empty sections say so.

Built with [React](https://react.dev), [Vite](https://vite.dev), [Tailwind CSS](https://tailwindcss.com) and [React Router](https://reactrouter.com).

If the project is useful to you, a star helps other developers find it.

## Quick start

You need [Git](https://git-scm.com) and [Node.js](https://nodejs.org) 22.22 or later in the 22 series, or 24.

```bash
git clone https://github.com/Dhie-boop/osj-website.git
cd osj-website
npm install
npm run dev
```

Then open <http://localhost:5173>.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm test` | Runs the test suite |
| `npm run lint` | Checks the code with ESLint |
| `npm run build` | Creates the production build in `dist/` |
| `npm run preview` | Serves the production build locally |

## Project structure

```text
src/
├── content/      Site copy and organisational data
├── components/   Interface components, grouped by page, plus common/ and layout/
├── hooks/        Shared React hooks
├── lib/          Pure logic: terminal, highlighter, validation, theme
├── pages/        One component per route
├── test/         Integration tests and helpers
├── index.css     Design tokens and theme colours
└── routes.jsx    Route table
```

The design specification is in [ui-designs.md](ui-designs.md).

## Updating content

You can update most of the site without touching a component. Edit the files in `src/content/`:

| To change | Edit | Field |
| --- | --- | --- |
| Contact email, social accounts | `site.js` | `contactEmail`, `socialLinks` |
| Team members, appointments | `team.js` | `teamMembers`; set `status: 'appointed'` on structure units |
| Projects, events, partners | `listings.js` | `projects`, `events`, `partners` |
| Community channels | `community.js` | `channels` |
| Blog articles | `blog.js` | `articles` |
| Programme status | `programmes.js` | `status: 'active'` once a programme runs |

Each file documents the shape of its entries. Only add information that is real and confirmed.

## Deployment

**Routing.** This is a single-page application, so the host must serve `index.html` for unknown paths. Use a Netlify `_redirects` file, a Vercel rewrite, or `try_files $uri /index.html` in Nginx.

**Membership form.** Set `VITE_MEMBERSHIP_ENDPOINT` to the URL that receives registrations as a JSON `POST` request (see [.env.example](.env.example)). The form reports success only after a 2xx response. Without an endpoint, it says that registration is not open yet and sends nothing.

## Contributing

Contributions of every size are welcome, including your first one. Start with the [contributing guide](CONTRIBUTING.md). Everyone taking part is expected to follow our [Code of Conduct](CODE_OF_CONDUCT.md).

Found a vulnerability? Please report it privately, as described in the [security policy](SECURITY.md).

## Licence

The code is released under the [MIT License](LICENSE).

The Open Source Juba name and logo are not covered by that licence. Please do not use them in a way that suggests your project is run or endorsed by Open Source Juba.
