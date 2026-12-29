> [!IMPORTANT]
> This plugin is incompatible with a few new Joplin features which are enabled by default.
>
> To use this plugin, the following changes must be made in Joplin settings:
>
> - **Uncheck** <kbd>Editor</kbd>-><kbd>Markdown editor: Render markup in editor</kbd>
> - **Uncheck** <kbd>Editor</kbd>-><kbd>Markdown editor: Interactive table editing</kbd>

<h1 align="center">
  <img alt="logo" src="media/logo.svg" width="250">
</h1>

<h4 align="center">Powerful <strong>interactive table editor</strong> for <a href="https://joplinapp.org">Joplin</a> notes</h4>

<p align="center">
  <a href="https://ckant.com/codemirror-markdown-tables"><strong>View live demo</strong></a>
</p>

<p align="center">
  <a href="https://discourse.joplinapp.org/t/plugin-better-tables/49029">
    <img alt="Joplin Plugin" src="https://img.shields.io/npm/v/joplin-plugin-better-tables?logo=joplin&label=plugin&color=1071D3&style=flat-square" />
  </a>
  <a href="https://discourse.joplinapp.org/t/plugin-better-tables/49029">
    <img alt="Downloads" src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fckant%2Fjoplin-plugin-stats%2Frefs%2Fheads%2Fmain%2Fdownloads.json&query=%24%5Bcom.ckant.joplin-plugin-better-tables%5D&style=flat-square&label=downloads&color=0D98ba" />
  </a>
  <a href="https://github.com/ckant/joplin-plugin-better-tables/blob/main/LICENSE">
    <img alt="MIT License" src="https://img.shields.io/badge/license-MIT-549E6A?style=flat-square" />
  </a>
</p>

<p align="center">
  <a href="#features">Features</a> •
  <a href="#installation">Installation</a> •
  <a href="#settings">Settings</a> •
  <a href="#troubleshooting">Troubleshooting</a> •
  <a href="#credits">Credits</a> •
  <a href="#license">License</a>
</p>

<div align="center"><img src="https://raw.githubusercontent.com/ckant/joplin-plugin-better-tables/main/media/preview.gif" alt="preview"></div>

## Features

### Table editor

- **Renders** Markdown table text as **interactive HTML tables**
- **Autoformats** and **prettifies** Markdown tables **while editing**
- **Renders** **custom styles** and **custom themes** in code and/or CSS
- **Renders** cells with **multi-line text**
- **Autocorrects line breaks** around tables **while editing** to keep them separate from surrounding text
- **Integrates** with native **undo history**
- **Integrates** with native **search**
- **Implements** touch-friendly controls and editing for **mobile**
- **Autoinserts line breaks** around **pasted tables** when necessary to keep them on their own lines
- **Autoescapes pipe characters** in cell text

#### Interactions

##### Type multi-line text

- **Create** line breaks with <kbd>Shift+Enter</kbd> (inserts a `<br>`)

##### Navigate around the table

- **Move around** the table with <kbd>Up</kbd>,<kbd>Down</kbd>,<kbd>Left</kbd>,<kbd>Right</kbd>
- **Move** to the **next cell** with <kbd>Tab</kbd>
  - **Append a new row** by moving past the last cell
- **Move** to the **previous cell** with <kbd>Shift+Tab</kbd>
  - **Prepend** a **new row** by moving before the first cell
- **Move** to the **cell below** with <kbd>Enter</kbd>
  - **Append** a **new row** by moving past the last row

##### Select cells

- **Select** a group of **cells** by <kbd>Clicking</kbd> and <kbd>Dragging</kbd>
  - **Scroll** the table by <kbd>Dragging</kbd> past the editor edge
- **Resize** the cell **selection** by <kbd>Shift+Clicking</kbd> and <kbd>Dragging</kbd>
- **Resize** the cell **selection** with <kbd>Shift+Up</kbd>,<kbd>Shift+Down</kbd>,<kbd>Shift+Left</kbd>,<kbd>Shift+Right</kbd>

##### Clear cells

- **Clear** selected cells with <kbd>Backspace</kbd>,<kbd>Delete</kbd>
- **Delete** selected **empty rows/columns** with <kbd>Backspace</kbd>,<kbd>Delete</kbd>

##### Copy/paste cells

- **Copy** selected cells **as a Markdown table** with <kbd>Ctrl+C</kbd>/<kbd>Cmd+C</kbd>
- **Cut** selected cells **as a Markdown table** with <kbd>Ctrl+X</kbd>/<kbd>Cmd+X</kbd>
- **Paste** a **Markdown table** into selected cells with <kbd>Ctrl+V</kbd>/<kbd>Cmd+V</kbd>
  - Select excess cells to **duplicate** the pasted Markdown table **across the extra cells**

##### Rearrange a row/column

- **Move row/column** by <kbd>Clicking Row/Column</kbd> and <kbd>Dragging</kbd> to a new location
  - **Scroll** the table by <kbd>Dragging</kbd> past the editor edge

##### Insert rows/columns

- **Insert** a **row** by <kbd>Clicking Row Border</kbd>
- **Insert** one or more **rows** by <kbd>Clicking Row Border</kbd> and <kbd>Dragging Down</kbd>
- **Insert** a **column** by <kbd>Clicking Column Border</kbd>
- **Insert** one or more **columns** by <kbd>Clicking Column Border</kbd> and <kbd>Dragging Right</kbd>

##### Delete empty rows/columns

- **Delete** one or more **empty rows** by <kbd>Clicking Row Border</kbd> and <kbd>Dragging Up</kbd>
- **Delete** one or more **empty columns** by <kbd>Clicking Column Border</kbd> and <kbd>Dragging Left</kbd>

##### Append rows/columns

- **Append** a **row** by <kbd>Clicking Table Bottom Button</kbd>
- **Append** one or more **rows** by <kbd>Clicking Table Bottom Button</kbd> and <kbd>Dragging Down</kbd>
- **Append** a **column** by <kbd>Clicking Table Right Button</kbd>
- **Append** one or more **columns** by <kbd>Clicking Table Right Button</kbd> and <kbd>Dragging Right</kbd>
- **Append** a **row and column** by <kbd>Clicking Table Bottom-Right Button</kbd>
- **Append** one or more **rows and columns** by <kbd>Clicking Table Bottom-Right Button</kbd> and <kbd>Dragging Down-Right</kbd>

##### Trim empty rows/columns

- **Trim** one or more **empty rows** by <kbd>Clicking Table Bottom Button</kbd> and <kbd>Dragging Up</kbd>
- **Trim** one or more **empty columns** by <kbd>Clicking Table Right Button</kbd> and <kbd>Dragging Left</kbd>
- **Trim** one or more **empty rows and columns** by <kbd>Clicking Table Bottom-Right Button</kbd> and <kbd>Dragging Up-Left</kbd>

##### Execute actions on a row/column

- **Open row/column menu** by <kbd>Clicking Row/Column</kbd>
  - **Sort by column**
  - **Align a column** to left, center, or right
  - **Unalign a column**
  - **Add a row/column**
  - **Move a row/column**
  - **Duplicate a row/column**
  - **Clear a row/column**
  - **Delete a row/column**

### Autocompletion

**A convenient autocomplete menu for creating tables**

- **Pop up** an **autocompletion menu** by <kbd>Typing</kbd>`|` on an empty line

### Keyboard shortcut / menu item

**A command that smartly inserts a new Markdown table**

- **Insert** a **new table** by clicking <kbd>Edit</kbd>-><kbd>Insert table</kbd>
  - **Select text** beforehand to **replace text** with a **new table**
- **Assign** a **keyboard shortcut** in <kbd>Settings</kbd>-><kbd>Keyboard Shortcuts</kbd>-><kbd>Insert table</kbd>

## Installation

> [!IMPORTANT]
> This plugin is incompatible with a few new Joplin features which are enabled by default.
>
> To use this plugin, the following changes must be made in Joplin settings:
>
> - **Uncheck** <kbd>Editor</kbd>-><kbd>Markdown editor: Render markup in editor</kbd>
> - **Uncheck** <kbd>Editor</kbd>-><kbd>Markdown editor: Interactive table editing</kbd>

> [!IMPORTANT]
> The plugin doesn't work with the legacy Markdown editor.
>
> Ensure that `Use the legacy Markdown editor` is **unchecked** in Joplin <kbd>Editor</kbd> settings under the <kbd>Show Advanced Settings</kbd> toggle.

```
Search for Better Tables in Joplin [Settings]->[Plugins]
```

## Settings

| Setting          | Options                                                                                                                                     | Description                                 |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| Light theme      | Light*<br>Dark<br>Minimal Light<br>Minimal Dark<br>GitHub Light<br>GitHub Dark<br>GitHub Soft Dark<br>macOS Light<br>macOS Dark<br>One Dark | Sets the table light theme                  |
| Dark theme       | Light<br>Dark*<br>Minimal Light<br>Minimal Dark<br>GitHub Light<br>GitHub Dark<br>GitHub Soft Dark<br>macOS Light<br>macOS Dark<br>One Dark | Sets the table dark theme                   |
| Handle position  | Inside*<br>Outside                                                                                                                          | Sets the position of row and column handles |
| Line wrapping    | Wrap*<br>Nowrap                                                                                                                             | Sets the line wrapping                      |

#### Table themes

| Name             | Description                                                                                                                       |
| ---------------- |-----------------------------------------------------------------------------------------------------------------------------------|
| Light            | Theme matching the Joplin default light theme with striped rows                                                                   |
| Dark             | Theme matching the Joplin default dark theme with striped rows                                                                    |
| Minimal Light    | Theme matching the Joplin default light theme without striped rows                                                                |
| Minimal Dark     | Theme matching the Joplin default dark theme without striped rows                                                                 |
| GitHub Light     | Theme based on table colors in GitHub's light theme                                                                               |
| GitHub Dark      | Theme based on table colors in GitHub's dark theme                                                                                |
| GitHub Soft Dark | Theme based on table colors in GitHub's soft dark theme                                                                           |
| macOS Light      | Theme matching the Joplin [macOS light theme](https://joplinapp.org/plugins/plugin/com.andrejilderda.macOSTheme) by andrejilderda |
| macOS Dark       | Theme matching the Joplin [macOS dark theme](https://joplinapp.org/plugins/plugin/com.andrejilderda.macOSTheme) by andrejilderda  |
| One Dark         | Theme based on colors in the [CodeMirror OneDark theme](https://github.com/codemirror/theme-one-dark)                             |

#### Advanced settings

> [!NOTE]
> These settings override styles and themes in [`codemirror-markdown-tables`](https://github.com/ckant/codemirror-markdown-tables)

##### Style overrides

| Setting                  | Values                    | Description                            |
| ------------------------ | ------------------------- | -------------------------------------- |
| Font family              | CSS `font-family`         | Overrides the font family              |
| Font size                | CSS `font-size`           | Overrides the font size                |
| Menu font family         | CSS `font-family`         | Overrides the menu font family         |
| Menu font size           | CSS `font-size`           | Overrides the menu font size           |
| Default header alignment | `Left`, `Center`, `Right` | Overrides the default header alignment |

##### Theme overrides

| Setting                        | Values      | Description                                        |
| ------------------------------ | ----------- | -------------------------------------------------- |
| Row background                 | CSS `color` | Overrides the theme row background                 |
| Header row background          | CSS `color` | Overrides the theme header row background          |
| Even row background            | CSS `color` | Overrides the theme even row background            |
| Odd row background             | CSS `color` | Overrides the theme odd row background             |
| Border color                   | CSS `color` | Overrides the theme border color                   |
| Border hover color             | CSS `color` | Overrides the theme border hover color             |
| Border active color            | CSS `color` | Overrides the theme border active color            |
| Outline color                  | CSS `color` | Overrides the theme outline color                  |
| Text color                     | CSS `color` | Overrides the theme text color                     |
| Menu border color              | CSS `color` | Overrides the theme menu border color              |
| Menu background                | CSS `color` | Overrides the theme menu background                |
| Menu hover background          | CSS `color` | Overrides the theme menu hover background          |
| Menu text color                | CSS `color` | Overrides the theme menu text color                |
| Menu hover text color          | CSS `color` | Overrides the theme menu hover text color          |
| Select all overlay focus color | CSS `color` | Overrides the theme select all overlay focus color |
| Select all overlay color       | CSS `color` | Overrides the theme select all overlay color       |

##### CSS overrides

Custom stylesheets can also override styles and themes

> [!TIP]
> Modify custom stylesheets in Joplin <kbd>Settings</kbd>-><kbd>General</kbd>-><kbd>Appearance</kbd>-><kbd>Show Advanced Settings</kbd>-><kbd>Custom stylesheet for Joplin-wide app styles</kbd>

> [!NOTE]
> The CSS variables are defined in `:root` scope

###### Style variables

| Property                                                           | Values                          | Description                                                             |
| ------------------------------------------------------------------ | ------------------------------- | ----------------------------------------------------------------------- |
| <code>--tbl-style-<strong>font-family</strong></code>              | CSS `font-family`               | Font family of text                                                     |
| <code>--tbl-style-<strong>font-size</strong></code>                | CSS `font-size`                 | Font size of text                                                       |
| <code>--tbl-style-<strong>menu-font-family</strong></code>         | CSS `font-family`               | Font family of menu item text                                           |
| <code>--tbl-style-<strong>menu-font-size</strong></code>           | CSS `font-size`                 | Font size of menu item text                                             |
| <code>--tbl-style-<strong>default-header-alignment</strong></code> | `"left"`, `"center"`, `"right"` | Alignment of text in header cell when its column is otherwise unaligned |

###### Theme variables

| Variable                                                           | Values      | Description                                                                                                                                                                                                                                                                                                                                                                                                   |
|--------------------------------------------------------------------| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| <code>--tbl-theme-<strong>row-background</strong></code>           | CSS `color` | Background color of all cells, unless overriden by other `*-row-background` properties                                                                                                                                                                                                                                                                                                                        |
| <code>--tbl-theme-<strong>header-row-background</strong></code>    | CSS `color` | Background color of the cells in the header row                                                                                                                                                                                                                                                                                                                                                               |
| <code>--tbl-theme-<strong>even-row-background</strong></code>      | CSS `color` | Background color of the cells in even rows                                                                                                                                                                                                                                                                                                                                                                    |
| <code>--tbl-theme-<strong>odd-row-background</strong></code>       | CSS `color` | Background color of the cells in odd rows (except the header row)                                                                                                                                                                                                                                                                                                                                             |
| <code>--tbl-theme-<strong>border-color</strong></code>             | CSS `color` | Color of borders                                                                                                                                                                                                                                                                                                                                                                                              |
| <code>--tbl-theme-<strong>border-hover-color</strong></code>       | CSS `color` | Color of a hovered border                                                                                                                                                                                                                                                                                                                                                                                     |
| <code>--tbl-theme-<strong>border-active-color</strong></code>      | CSS `color` | Color of a clicked border                                                                                                                                                                                                                                                                                                                                                                                     |
| <code>--tbl-theme-<strong>outline-color</strong></code>            | CSS `color` | Color of the outline around selected cells                                                                                                                                                                                                                                                                                                                                                                    |
| <code>--tbl-theme-<strong>text-color</strong></code>               | CSS `color` | Color of text                                                                                                                                                                                                                                                                                                                                                                                                 |
| <code>--tbl-theme-<strong>menu-border-color</strong></code>        | CSS `color` | Color of menu borders                                                                                                                                                                                                                                                                                                                                                                                         |
| <code>--tbl-theme-<strong>menu-background</strong></code>          | CSS `color` | Background color of menu items                                                                                                                                                                                                                                                                                                                                                                                |
| <code>--tbl-theme-<strong>menu-hover-background</strong></code>    | CSS `color` | Background color of a hovered menu item                                                                                                                                                                                                                                                                                                                                                                       |
| <code>--tbl-theme-<strong>menu-text-color</strong></code>          | CSS `color` | Color of menu item text                                                                                                                                                                                                                                                                                                                                                                                       |
| <code>--tbl-theme-<strong>menu-hover-text-color</strong></code>    | CSS `color` | Color of hovered menu item text                                                                                                                                                                                                                                                                                                                                                                               |
| <code>--tbl-theme-<strong>select-all-focus-overlay</strong></code> | CSS `color` | Color of the layer overlaid on table when a <kbd>Select All</kbd> takes place and the editor has focus<br><br>The overlay shows as an alpha layer _above the table_ whereas CodeMirror places its default selection background _behind editor text_<br>So specify an alpha overlay color that, when mixed with the table background color, mimics the opaque CodeMirror selection background color            |
| <code>--tbl-theme-<strong>select-all-blur-overlay</strong></code>  | CSS `color` | Color of the layer overlaid on table when a <kbd>Select All</kbd> takes place and the editor _doesn't_ have focus<br><br>The overlay shows as an alpha layer _above the table_ whereas CodeMirror places its default selection background _behind editor text_<br>So specify an alpha overlay color that, when mixed with the table background color, mimics the opaque CodeMirror selection background color |

###### Custom stylesheet example

```css
/* Set a row background that only applies in light mode */
:root:has([data-tbl-theme-mode="light"]) {
  --tbl-theme-row-background: gray;
}

/* Set a row background that only applies in dark mode */
:root:has([data-tbl-theme-mode="dark"]) {
  --tbl-theme-row-background: #000;
}

/* Set a custom font */
:root {
  --tbl-style-font-family: monospace;
  --tbl-style-font-size: 13px;
}
```

## Troubleshooting

### The plugin isn't working

- Ensure that `Markdown editor: Render markup in editor` is **unchecked** in Joplin <kbd>Editor</kbd> settings.
- Ensure that `Markdown editor: Interactive table editing` is **unchecked** in Joplin <kbd>Editor</kbd> settings.
- Ensure that `Use the legacy Markdown editor` is **unchecked** in Joplin <kbd>Editor</kbd> settings under the <kbd>Show Advanced Settings</kbd> toggle.

## Credits

- [Joplin](https://joplinapp.org)
- [CodeMirror](https://codemirror.net)
- [Svelte](https://svelte.dev)

## License

Copyright © 2026 [Chris Kant](https://github.com/ckant).<br />
This project is [MIT](https://github.com/ckant/joplin-plugin-better-tables/blob/main/LICENSE) licensed
