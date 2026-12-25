# Contributing to Udav for VS Code

## Try your changes

Open the folder in VS Code and run the extension host:

```sh
code --extensionDevelopmentPath="$PWD" path/to/some.udav
```

Run `npm ci` once; there is nothing to build. Reload the window after a change. **Developer: Inspect Editor Tokens and Scopes** shows how a token is highlighted.

## Where things are

- `extension.js` — starts `udav lsp`; everything about the language itself lives in [Udav](https://github.com/nub-project/Udav/blob/main/src/udav/lsp.py)
- `syntaxes/udav.tmLanguage.json` — highlighting
- `snippets/udav.json` — snippets
- `language-configuration.json` — comments, brackets and indentation

## Keeping up with the language

Udav is the source of truth: the words are in [`src/udav/words.py`](https://github.com/nub-project/Udav/blob/main/src/udav/words.py). A snippet must pass `udav --check` and keep the style of `udav format`.

## Commits and issues

Commits follow [Conventional Commits](https://www.conventionalcommits.org/), subject line only. Report bugs and suggestions in [GitHub issues](https://github.com/nub-project/Udav_VS_Code/issues), vulnerabilities as described in [SECURITY.md](SECURITY.md).
