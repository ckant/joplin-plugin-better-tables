import { closeBrackets, closeBracketsKeymap } from "@codemirror/autocomplete"
import { defaultKeymap, historyKeymap } from "@codemirror/commands"
import { html } from "@codemirror/lang-html"
import { indentUnit } from "@codemirror/language"
import { searchKeymap } from "@codemirror/search"
import { Extension } from "@codemirror/state"
import { EditorView, highlightSpecialChars, keymap } from "@codemirror/view"
import { Autolink, Strikethrough } from "@lezer/markdown"

import {
  insertEmptyMarkdownTable,
  markdownTableAutocompleter,
  markdownTables,
  TableStyle,
  TableStyleProps,
  TableTheme,
  TableThemeProps,
} from "codemirror-markdown-tables"

import { Config } from "./model/config"

const joplinLightProps: TableThemeProps = {
  "--tbl-theme-text-color": "var(--joplin-color)",

  "--tbl-theme-menu-border-color": "var(--joplin-divider-color)",
  "--tbl-theme-menu-background": "var(--joplin-background-color3)",
  "--tbl-theme-menu-hover-background": "var(--joplin-background-color-hover3)",
  "--tbl-theme-menu-text-color": "var(--joplin-color)",
  "--tbl-theme-menu-hover-text-color": "var(--joplin-color)",

  // Joplin light theme selection focused background: rgb(215 212 240) / #d7d4f0
  // Joplin light theme selection blurred background: rgb(217 217 217) / #d9d9d9
}

const joplinDarkProps: TableThemeProps = {
  "--tbl-theme-text-color": "var(--joplin-color)",

  "--tbl-theme-menu-border-color": "var(--joplin-divider-color)",
  "--tbl-theme-menu-background": "var(--joplin-background-color3)",
  "--tbl-theme-menu-hover-background": "var(--joplin-background-color-hover3)",
  "--tbl-theme-menu-text-color": "var(--joplin-color)",
  "--tbl-theme-menu-hover-text-color": "var(--joplin-color)",

  // Joplin dark theme selection focus background: rgb(107 107 107) / #6b6b6b
  // Joplin dark theme selection blurred background: rgb(68 68 68) / #444444
}

const themes = {
  light: TableTheme.light.with(joplinLightProps).with({
    "--tbl-theme-header-row-background": "#f7f7f7",
    "--tbl-theme-odd-row-background": "#f7f7f7",
  }),
  dark: TableTheme.dark.with(joplinDarkProps).with({
    "--tbl-theme-header-row-background": "#28292a",
    "--tbl-theme-odd-row-background": "#28292a",
  }),
  minimalLight: TableTheme.light.with(joplinLightProps),
  minimalDark: TableTheme.dark.with(joplinDarkProps),
  githubLight: TableTheme.githubLight.with(joplinLightProps),
  githubDark: TableTheme.githubDark.with(joplinDarkProps),
  githubSoftDark: TableTheme.githubSoftDark.with(joplinDarkProps),
  macOsLight: TableTheme.light.with({
    "--tbl-theme-row-background": "var(--g-primary-Background, #ffffff)",

    "--tbl-theme-border-color": "#e6e6e6",

    "--tbl-theme-outline-color": "var(--s-accentColor, #007bff)",

    "--tbl-theme-text-color": "var(--g-textColor, #000000)",

    "--tbl-theme-menu-text-color": "var(--g-textColor, #000000)",
  }),
  macOsDark: TableTheme.dark.with({
    "--tbl-theme-row-background": "var(--g-primary-Background, #1e1e1e)",

    "--tbl-theme-border-color": "#343434",

    "--tbl-theme-outline-color": "var(--s-accentColor, #007bff)",

    "--tbl-theme-text-color": "var(--g-textColor, #ffffff)",

    "--tbl-theme-menu-text-color": "var(--g-textColor, #ffffff)",

    "--tbl-theme-select-all-focus-overlay": "rgb(250 250 250 / 35%)",
    "--tbl-theme-select-all-blur-overlay": "rgb(254 254 254 / 17%)",
  }),
  oneDark: TableTheme.oneDark.with(joplinDarkProps).with({
    "--tbl-theme-select-all-focus-overlay": "rgb(249 241 224 / 32%)",
    "--tbl-theme-select-all-blur-overlay": "rgb(240 215 166 / 14%)",
  }),
} as const satisfies Record<string, TableTheme>

/**
 * Returns BetterTables extension configured by the given {@link config}.
 */
export function extension({
  platform,
  editorFontFamily,
  editorFontSizePixels,
  editorAutocompleteMarkup,
  editorAutoMatchingBraces,
  editorSpellcheckEnabled,
  lightTheme,
  darkTheme,
  handlePosition,
  lineWrapping,
  userLightTheme,
  userDarkTheme,
  userStyle,
}: Config): Extension {
  return [
    markdownTables({
      theme: {
        light: themes[lightTheme].with(userLightTheme),
        dark: themes[darkTheme].with(userDarkTheme),
      },
      style: TableStyle.default
        .with(joplinStyle({ platform, editorFontFamily, editorFontSizePixels }))
        .with(userStyle),
      handlePosition,
      lineWrapping,
      markdownConfig: {
        extensions: [Strikethrough, Autolink],
        completeHTMLTags: editorAutocompleteMarkup ? undefined : false,
        htmlTagLanguage: editorAutocompleteMarkup
          ? undefined
          : html({ matchClosingTags: false, autoCloseTags: false }),
      },
      extensions: [
        highlightSpecialChars(),
        indentUnit.of("\t"),
        EditorView.contentAttributes.of({
          autocapitalize: "sentence",
          autocorrect: editorSpellcheckEnabled ? "true" : "false",
          spellcheck: editorSpellcheckEnabled ? "true" : "false",
        }),
        editorAutoMatchingBraces ? closeBrackets() : [],
        keymap.of([...defaultKeymap, ...(editorAutoMatchingBraces ? closeBracketsKeymap : [])]),
      ],
      globalKeyBindings: [...historyKeymap, ...searchKeymap],
    }),
    markdownTablesJoplinCss({ platform }),
  ]
}

export const insertTable = insertEmptyMarkdownTable()
export const completionSource = markdownTableAutocompleter()

function joplinStyle({
  platform,
  editorFontFamily,
  editorFontSizePixels,
}: {
  platform: "desktop" | "mobile"
  editorFontFamily: string
  editorFontSizePixels: number
}): TableStyleProps {
  const fontSize =
    platform === "desktop" ? `${editorFontSizePixels}px` : `${(editorFontSizePixels / 16) * 13}pt`

  return {
    "--tbl-style-font-family": editorFontFamily,
    "--tbl-style-font-size": fontSize,

    "--tbl-style-menu-font-family": editorFontFamily,

    "--tbl-style-menu-font-size": `calc(0.9 * ${fontSize})`,
  }
}

function markdownTablesJoplinCss({ platform }: { platform: "desktop" | "mobile" }): Extension {
  return EditorView.theme({
    "& .tbl-table-widget": {
      contain: "inline-size",
    },
    '&[data-tbl-handle-position="outside"] > .cm-scroller': {
      "padding-left": "16px",
    },
    '&[data-tbl-handle-position="outside"] .tbl-table-widget': {
      "margin-left": "-15px",
    },
    '&[data-tbl-handle-position="inside"] .tbl-table-widget': {
      "padding-left": `${platform === "desktop" ? "1px" : undefined}`,
    },
  })
}
