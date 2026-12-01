# Set up this site on a Mac (for Codex)

Paste everything below the line into the Codex app, in a new chat. It installs what the site
needs, downloads it into `~/Projects/rive-pixel-site`, and checks that it runs. Accept the GitHub
invitation to `rive-pixel-site` first (e-mail, or github.com/notifications).

---

Set up the rive & pixel. website on this Mac so I can change it with you. Do each step, skip what
is already installed, and tell me in plain words what you did. Stop and ask me if a step fails.

1. Install Homebrew if `brew` is missing (https://brew.sh), then with brew: `git`, `node@22`,
   `pnpm`, `gh`. Make sure `node -v` prints v22.
2. Run `gh auth login` (GitHub.com, HTTPS, log in with a web browser) and walk me through it.
   Then `gh auth setup-git`.
3. If git has no name and e-mail yet, ask me for my name, and use my GitHub no-reply address as
   the e-mail (`gh api user --jq '"\(.id)+\(.login)@users.noreply.github.com"'`).
4. `gh repo clone AmineBen01/rive-pixel-site ~/Projects/rive-pixel-site`, then in that folder
   `pnpm i` and `pnpm check`. It must end without errors.
5. Read `AGENTS.md` in that folder: it says where everything on the site lives and the rules for
   changing it.
6. Start `pnpm dev`, give me the local address so I can look at the site, then stop it.
7. Tell me how to work from now on: open the folder `~/Projects/rive-pixel-site` in Codex and ask
   for a change in plain words ("change the Vitrine price to 2'100.-"). Once you push it, the
   site is live about a minute later at https://rive-pixel.vercel.app.
