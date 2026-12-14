import { opacity, tokenThemeMap } from "./helpers";
import { generateTheme, type KarmaBaseVariant } from "./generateTheme";
import { KARMA, KARMA_LIGHT } from "./tokens";

type ThemeStyle = Record<
	string,
	| string
	| null
	| string[]
	| unknown[]
	| Record<string, { color?: string; font_style?: "italic" | "normal" }>
>;

type ZedTheme = {
	name: string;
	appearance: "dark" | "light";
	style: ThemeStyle;
};

type ZedThemeFamily = {
	$schema: string;
	name: string;
	author: string;
	themes: ZedTheme[];
};

const schema = "https://zed.dev/schema/themes/v0.2.0.json";

function tokensForVariant(variant: KarmaBaseVariant) {
	return variant === "default" ? KARMA : KARMA_LIGHT;
}

function variantName(variant: KarmaBaseVariant) {
	return variant === "default" ? "Karma" : "Karma Light";
}

function variantAppearance(variant: KarmaBaseVariant) {
	return variant === "default" ? "dark" : "light";
}

function colorValue(value: string | { foreground: string }) {
	return typeof value === "string" ? value : value.foreground;
}

export function generateZedTheme(variant: KarmaBaseVariant = "default"): ZedTheme {
	const vscodeTheme = generateTheme(variant);
	const theme = tokensForVariant(variant);
	const c = vscodeTheme.colors;
	const semantic = vscodeTheme.semanticTokenColors;
	const {
		blue,
		green,
		orange,
		purple,
		highlight,
		red,
		yellow,
		yellowButDarker,
		gray,
	} = theme;

	const accent = tokenThemeMap({ default: yellow, light: highlight }, variant);
	const activeSubtle = tokenThemeMap(
		{ default: gray[17], light: opacity(gray[12], 80) },
		variant,
	);
	const hoverSubtle = tokenThemeMap(
		{ default: gray[14], light: opacity(gray[12], 32) },
		variant,
	);
	const selectedSubtle = tokenThemeMap(
		{ default: gray[15], light: opacity(gray[12], 48) },
		variant,
	);
	const listSelectionBackground = c["quickInputList.focusBackground"];
	const terminalDimBlack = tokenThemeMap(
		{ default: gray[1], light: gray[1] },
		variant,
	);
	const terminalDimOpacity = variant === "default" ? 153 : 160;
	const terminalDimColor = (color: string) => opacity(color, terminalDimOpacity);
	const warningBackground = opacity(orange, variant === "default" ? 25 : 32);
	const infoBackground = opacity(blue, variant === "default" ? 25 : 32);
	const hintBackground = opacity(purple, variant === "default" ? 25 : 32);
	const successBackground = opacity(green, 32);

	return {
		name: variantName(variant),
		appearance: variantAppearance(variant),
		style: {
			"background.appearance": "opaque",
			accents: [accent, red, blue],

			// App surfaces. Zed has fewer named surfaces than VS Code, so these map
			// to the closest workbench backgrounds in the generated VS Code theme.
			background: c["editor.background"],
			"surface.background": c["sideBar.background"],
			"elevated_surface.background": c["editorWidget.background"],
			"panel.background": c["panel.background"],
			"status_bar.background": c["statusBar.background"],
			"title_bar.background": c["titleBar.activeBackground"],
			"title_bar.inactive_background": c["titleBar.inactiveBackground"],
			"toolbar.background": c["editorGroupHeader.tabsBackground"],
			"tab_bar.background": c["editorGroupHeader.tabsBackground"],
			"tab.active_background": c["tab.activeBackground"],
			"tab.inactive_background": c["tab.inactiveBackground"],

			// Borders. Zed uses generic focus/selection borders where VS Code has
			// per-component focus colors.
			border: c["focusBorder"],
			"border.variant": c["sideBar.border"],
			"border.focused": c["list.focusOutline"],
			"border.selected": c["activityBar.activeBorder"],
			"border.transparent": c["editor.background"],
			"border.disabled": c["editor.background"],
			"pane.focused_border": c["panel.border"],
			"pane_group.border": c["editorGroup.border"],
			"panel.focused_border": c["panel.border"],
			"panel.indent_guide": c["tree.indentGuidesStroke"],
			"panel.indent_guide_hover": gray[4],
			"panel.indent_guide_active": opacity(highlight, 64),

			// Zed elements are generic controls. Ghost elements are controls/list rows
			// that sit directly on a surface.
			"element.background": c["button.background"],
			"element.hover": c["button.hoverBackground"],
			"element.active": c["statusBarItem.activeBackground"],
			"element.selected": c["inputOption.activeBackground"],
			"element.disabled": c["editor.background"],
			"ghost_element.background": null,
			"ghost_element.hover": hoverSubtle,
			"ghost_element.active": activeSubtle,
			"ghost_element.selected": listSelectionBackground,
			"ghost_element.disabled": null,
			"drop_target.background": c["list.dropBackground"],

			text: c.foreground,
			"text.muted": c.descriptionForeground,
			"text.placeholder": c["input.placeholderForeground"],
			"text.disabled": c["activityBar.inactiveForeground"],
			"text.accent": c["list.activeSelectionForeground"],
			icon: c["icon.foreground"],
			"icon.muted": c["activityBar.foreground"],
			"icon.disabled": c["activityBar.inactiveForeground"],
			"icon.placeholder": c["input.placeholderForeground"],
			"icon.accent": c["list.activeSelectionForeground"],
			"link_text.hover": c["textLink.activeForeground"],

			"scrollbar.thumb.background": c["scrollbarSlider.background"],
			"scrollbar.thumb.hover_background": c["scrollbarSlider.hoverBackground"],
			"scrollbar.thumb.border": c["scrollbar.shadow"],
			"scrollbar.track.background": c["scrollbar.shadow"],
			"scrollbar.track.border": c["scrollbar.shadow"],

			// VS Code paints all source text with the `source` token rule, not editor.foreground.
			"editor.foreground": gray[10],
			"editor.background": c["editor.background"],
			"editor.gutter.background": c["editorGutter.background"],
			"editor.subheader.background": c["editorGroupHeader.tabsBackground"],
			"editor.active_line.background": c["editor.lineHighlightBackground"],
			"editor.highlighted_line.background": c["editor.hoverHighlightBackground"],
			"editor.line_number": c["editorLineNumber.foreground"],
			"editor.active_line_number": c["editorLineNumber.activeForeground"],
			"editor.invisible": c["editorWhitespace.foreground"],
			"editor.wrap_guide": c["editorIndentGuide.background"],
			"editor.active_wrap_guide": c["editorWhitespace.foreground"],
			"editor.indent_guide": c["editorIndentGuide.background"],
			"editor.indent_guide_active": c["editorWhitespace.foreground"],
			"editor.document_highlight.read_background": c["editor.wordHighlightBackground"],
			"editor.document_highlight.write_background":
				c["editor.wordHighlightStrongBackground"],
			"editor.document_highlight.bracket_background":
				c["editorBracketMatch.background"],
			"search.match_background": c["editor.findMatchBackground"],

			"terminal.background": c["terminal.background"],
			"terminal.foreground": c["terminal.foreground"],
			"terminal.bright_foreground": c["terminal.ansiBrightWhite"],
			"terminal.dim_foreground": c["terminal.ansiBrightBlack"],
			"terminal.ansi.background": c["terminal.background"],
			"terminal.ansi.black": c["terminal.ansiBlack"],
			"terminal.ansi.bright_black": c["terminal.ansiBrightBlack"],
			"terminal.ansi.dim_black": terminalDimBlack,
			"terminal.ansi.red": c["terminal.ansiRed"],
			"terminal.ansi.bright_red": c["terminal.ansiBrightRed"],
			"terminal.ansi.dim_red": terminalDimColor(c["terminal.ansiRed"]),
			"terminal.ansi.green": c["terminal.ansiGreen"],
			"terminal.ansi.bright_green": c["terminal.ansiBrightGreen"],
			"terminal.ansi.dim_green": terminalDimColor(c["terminal.ansiGreen"]),
			"terminal.ansi.yellow": c["terminal.ansiYellow"],
			"terminal.ansi.bright_yellow": c["terminal.ansiBrightYellow"],
			"terminal.ansi.dim_yellow": terminalDimColor(c["terminal.ansiYellow"]),
			"terminal.ansi.blue": c["terminal.ansiBlue"],
			"terminal.ansi.bright_blue": c["terminal.ansiBrightBlue"],
			"terminal.ansi.dim_blue": terminalDimColor(c["terminal.ansiBlue"]),
			"terminal.ansi.magenta": c["terminal.ansiMagenta"],
			"terminal.ansi.bright_magenta": c["terminal.ansiBrightMagenta"],
			"terminal.ansi.dim_magenta": terminalDimColor(c["terminal.ansiMagenta"]),
			"terminal.ansi.cyan": c["terminal.ansiCyan"],
			"terminal.ansi.bright_cyan": c["terminal.ansiBrightCyan"],
			"terminal.ansi.dim_cyan": terminalDimColor(c["terminal.ansiCyan"]),
			"terminal.ansi.white": c["terminal.ansiWhite"],
			"terminal.ansi.bright_white": c["terminal.ansiBrightWhite"],
			"terminal.ansi.dim_white": terminalDimColor(c["terminal.ansiWhite"]),

			created: c["editorGutter.addedBackground"],
			"created.background": opacity(c["editorGutter.addedBackground"], 32),
			"created.border": c["editorGutter.addedBackground"],
			deleted: c["editorGutter.deletedBackground"],
			"deleted.background": opacity(c["editorGutter.deletedBackground"], 25),
			"deleted.border": c["editorGutter.deletedBackground"],
			modified: c["editorGutter.modifiedBackground"],
			"modified.background": opacity(c["editorGutter.modifiedBackground"], 25),
			"modified.border": c["editorGutter.modifiedBackground"],
			conflict: c["gitDecoration.conflictingResourceForeground"],
			"conflict.background": opacity(
				c["gitDecoration.conflictingResourceForeground"],
				38,
			),
			"conflict.border": c["gitDecoration.conflictingResourceForeground"],
			renamed: blue,
			"renamed.background": opacity(blue, 25),
			"renamed.border": blue,
			ignored: c["gitDecoration.ignoredResourceForeground"],
			"ignored.background": null,
			"ignored.border": null,
			hidden: c["list.inactiveSelectionIconForeground"],
			"hidden.background": null,
			"hidden.border": null,
			error: c["editorError.foreground"],
			"error.background": opacity(red, 25),
			"error.border": c["editorError.foreground"],
			warning: c["editorWarning.foreground"],
			"warning.background": warningBackground,
			"warning.border": c["editorWarning.foreground"],
			info: c["editorInfo.foreground"],
			"info.background": infoBackground,
			"info.border": c["editorInfo.foreground"],
			hint: c["editorHint.foreground"],
			"hint.background": hintBackground,
			"hint.border": c["editorHint.foreground"],
			success: green,
			"success.background": successBackground,
			"success.border": green,
			predictive: c.descriptionForeground,
			"predictive.background": selectedSubtle,
			"predictive.border": c["editorIndentGuide.background"],
			unreachable: c["activityBar.inactiveForeground"],
			"unreachable.background": null,
			"unreachable.border": null,
			players: [],

			syntax: {
				attribute: {
					color: blue,
					font_style: "italic",
				},
				boolean: {
					color: purple,
				},
				class: {
					color: green,
				},
				comment: {
					color: gray[6],
					font_style: "italic",
				},
				"comment.doc": {
					color: gray[6],
					font_style: "italic",
				},
				constant: {
					color: purple,
				},
				constructor: {
					color: green,
				},
				function: {
					color: colorValue(semantic.function),
				},
				interface: {
					color: colorValue(semantic.interface),
					font_style: "italic",
				},
				keyword: {
					color: red,
				},
				// storage.type in VS Code: const, let, function, class, interface, type, enum.
				"keyword.declaration": {
					color: blue,
					font_style: "italic",
				},
				label: {
					color: green,
				},
				// Elixir module aliases; VS Code shows them upright.
				module: {
					color: green,
				},
				namespace: {
					color: gray[10],
				},
				link_text: {
					color: green,
				},
				link_uri: {
					color: green,
				},
				number: {
					color: purple,
				},
				operator: {
					color: red,
				},
				preproc: {
					color: purple,
				},
				property: {
					color: colorValue(semantic.property),
				},
				punctuation: {
					color: gray[7],
				},
				"punctuation.bracket": {
					color: gray[7],
				},
				"punctuation.delimiter": {
					color: gray[7],
				},
				"punctuation.delimiter.jsx": {
					color: red,
				},
				"punctuation.list_marker": {
					color: gray[7],
				},
				"punctuation.special": {
					color: gray[7],
				},
				string: {
					color: yellowButDarker,
				},
				"string.escape": {
					color: purple,
				},
				"string.regex": {
					color: yellowButDarker,
				},
				"string.special": {
					color: yellow,
				},
				"string.special.symbol": {
					color: purple,
				},
				tag: {
					color: red,
				},
				"tag.component": {
					color: blue,
				},
				"selector.class": {
					color: green,
				},
				"selector.id": {
					color: orange,
				},
				"selector.pseudo": {
					color: blue,
				},
				"function.kwargs": {
					color: orange,
					font_style: "italic",
				},
				"text.literal": {
					color: orange,
				},
				title: {
					color: yellowButDarker,
				},
				// VS Code's TextMate types are upright; only the language server's
				// `type` and `interface` semantic tokens are italic. Zed reaches
				// `type.semantic` with these settings rules:
				// { "token_type": "type", "style": ["type.semantic"] }
				// { "token_type": "interface", "style": ["type.semantic"] }
				type: {
					color: green,
				},
				"type.builtin": {
					color: blue,
					font_style: "italic",
				},
				"type.class": {
					color: green,
				},
				"type.enum": {
					color: green,
				},
				"type.enum.member": {
					color: gray[10],
				},
				"type.struct": {
					color: green,
				},
				"type.unit": {
					color: red,
				},
				"type.interface": {
					color: colorValue(semantic.interface),
					font_style: "italic",
				},
				"type.parameter": {
					color: green,
				},
				"type.semantic": {
					color: colorValue(semantic.type),
					font_style: "italic",
				},
				// VS Code leaves plain variables uncoloured; only language-server
				// semantic tokens turn them purple. Zed reaches `variable.semantic`
				// with `"semantic_tokens": "combined"` and this settings rule:
				// { "token_type": "variable", "style": ["variable.semantic"] }
				variable: {
					color: gray[10],
				},
				"variable.parameter": {
					color: orange,
					font_style: "italic",
				},
				"variable.semantic": {
					color: colorValue(semantic.variable),
				},
				"variable.special": {
					color: gray[12],
					font_style: "italic",
				},
			},
		},
	};
}

export function generateZedThemeFamily(): ZedThemeFamily {
	return {
		$schema: schema,
		name: "Karma",
		author: "Sreetam Das",
		themes: [generateZedTheme(), generateZedTheme("light")],
	};
}
