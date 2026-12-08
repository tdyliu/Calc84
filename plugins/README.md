# Calc 84 plugins

A plugin is a JavaScript file that adds to the calculator: functions, menu items, themes, keypad layouts, or anything else you can do from JavaScript. Add one in **Options → Plugins**, either from a file or from a link (a GitHub file page works). Plugins are saved on the device and run every time the app starts.

**Plugins run with full access to the calculator. Only add plugins you trust.**

If a plugin breaks the app, open it with `#safe` at the end of the address (web version) to start without plugins, or use **Options → Reset calculator**, which also removes plugins.

## Writing one

The file runs once at startup with one variable, `calc`. A `// @name …` comment sets the name shown in Options. See [example.js](example.js).

| `calc.…` | What it does |
|---|---|
| `fn(name, f, help)` | Adds a function usable in any entry, e.g. `pct(3, 4)`, and lists it under **Math → Plugins**. Arguments arrive as numbers (or math.js values for matrices and lists). |
| `menu(label, insert, help)` | Adds an item to **Math → Plugins**. `insert` is the text to type, or a function to run. |
| `insert(text)` | Types text into the current box, as if a key were pressed. |
| `theme(id, label, tokens)` | Adds a theme to Options. `tokens` maps names to colors: `paper grid grid2 ink graphite sheet err` (screen), `padbg key keyink edge op opink sci red redbg` (keypad), `hl hlink hlband` (highlight), `c1`–`c6` (graph colors). |
| `layout(id, {name, cols, sci, main})` | Adds a keypad layout. Build keys with `calc.keys`: `K(label, text)`, `A(label, action)`, `G(label, menu)`, `N(digit)`; see `LAYOUTS` in `www/index.html`. |
| `action(name, f)` | Adds a key action that layouts can use with `A(label, name)`. |
| `css(text)` | Adds a style sheet. |
| `math` | The [math.js](https://mathjs.org/docs/) instance the calculator uses. |
| `state` | The saved calculator state (history, variables, lists, options). |
| `version` | The app version, like `"1.4.0"`. |
