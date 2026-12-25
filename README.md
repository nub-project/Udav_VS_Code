# Udav for VS Code

<p align="center">
  <img src="assets/icon.png" alt="Udav icon" width="160">
</p>

Syntax highlighting and snippets for [Udav](https://github.com/nub-project/Udav), Python with Ukrainian keywords. The extension works with `.udav` files and follows Udav 4.0.

## Features

- Highlighting for Ukrainian and English keywords, built-in names, declarations, calls, decorators, numbers, comments, strings and f-strings with `{}` expressions.
- Formatting, the same as `udav format`, including `.editorconfig`.
- Comment toggling, bracket matching, auto-closing pairs and indentation after `:`.
- Snippets for the code structures below.

| Prefix | Inserts |
| --- | --- |
| `функція`, `метод`, `лямбда` | function, method, lambda expression |
| `якщо`, `якщоінакше`, `а_якщо` | conditions |
| `для`, `длядіапазон`, `поки` | loops |
| `обери` | match statement |
| `спробуй`, `спробуйнаприкінці`, `маючи` | exceptions and `with` |
| `клас`, `класспадок` | classes |
| `підключи`, `із`, `головна` | imports and the `__main__` guard |
| `тест` | test block for `*.test.udav` files |

Formatting needs Udav 4.0 or later. The extension runs `udav` from `PATH`; set `udav.path` if it is somewhere else. To format on save:

```json
"[udav]": { "editor.formatOnSave": true }
```

The extension does not run or check code. Use `udav`, `udav --check` and `udav test` for that.

## Install

Download the `.vsix` file from the [releases page](https://github.com/nub-project/Udav_VS_Code/releases) and install it:

```sh
code --install-extension udav-lang-v1.0.0-universal.vsix
```

## License and contributing

- [License](LICENSE)
- [Contributing guide](CONTRIBUTING.md)
- [Code of Conduct](CODE_OF_CONDUCT.md)
- [Security policy](SECURITY.md)
