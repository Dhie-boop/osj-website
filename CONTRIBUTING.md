# Contributing to Open Source Juba

Thank you for helping to build Open Source Juba. You do not need to be an expert: fixing a typo, improving a sentence or reporting a bug are all real contributions.

By taking part, you agree to follow our [Code of Conduct](CODE_OF_CONDUCT.md).

## Ways to contribute

- **Report a bug.** [Open an issue](https://github.com/Dhie-boop/osj-website/issues/new) with the steps to reproduce it, what you expected, what happened, and your browser and device. Screenshots help.
- **Suggest an improvement.** Open an issue that explains the problem before the solution.
- **Improve the writing or design.** Clearer text and better accessibility matter as much as code.
- **Fix something.** Look through the [open issues](https://github.com/Dhie-boop/osj-website/issues) and comment on the one you would like to take.

For anything larger than a small fix, please open an issue first so nobody's work is wasted.

**Do not open a public issue for a security problem.** Follow the [security policy](SECURITY.md) instead.

## Your first pull request

1. Fork the repository on GitHub, then clone your fork:

   ```bash
   git clone https://github.com/<your-username>/osj-website.git
   cd osj-website
   npm install
   ```

2. Create a branch with a short, descriptive name:

   ```bash
   git switch -c fix-footer-link
   ```

3. Start the site with `npm run dev` and make your change.

4. Check your work. All three commands should pass:

   ```bash
   npm test
   npm run lint
   npm run build
   ```

5. Commit and push:

   ```bash
   git add <changed-files>
   git commit -m "Fix broken link in the footer"
   git push origin fix-footer-link
   ```

6. Open a pull request on GitHub. Say what changed and why, link the issue (for example, `Closes #12`), and add screenshots if the change is visible.

A maintainer will review it and may ask for changes. That is a normal part of open source, not a sign that you did something wrong.

## Guidelines

### Pull requests

- Keep each pull request to one topic.
- Write commit messages as short instructions: "Add event card", not "Added event card".
- Add or update tests when you change behaviour.
- Discuss new dependencies in an issue first.

### Content

- Edit site copy and data in `src/content/`, not inside components.
- Never add invented people, partners, events, projects or statistics. If something is not real yet, leave the list empty and the site will say so.
- Use plain language and British spelling.

### Interface

- Check your change in light and dark mode, and at phone and desktop widths.
- Make sure everything works with a keyboard and has a readable label.
- Reuse the components in `src/components/common/` before creating new ones.
- Use Sansation for interface text. Keep the monospaced font for code, commands and terminal output.

### Colours and dark mode

Colours for both themes are variables in `src/index.css`. Utilities such as `text-navy` and `bg-white` adapt to the theme on their own, so avoid hard-coded colour values. Add the `surface-dark` class to any block that should stay dark in both themes.

The theme logic is in `src/lib/theme.js`. A small copy in `index.html` prevents a flash on load, so keep the two in step.

### Logo files

The original artwork is `public/OSJ Official Logo.png`. The other files are made from it and must be regenerated if it changes:

| File | Use |
| --- | --- |
| `osj-logo.webp`, `osj-logo-dark.webp` | Full logo in the footer and README |
| `osj-mark.webp`, `osj-mark-dark.webp` | Symbol in the header |
| `favicon.png` | Browser tab icon |

## Licence of contributions

By contributing, you agree that your work is released under the project's [MIT License](LICENSE).
