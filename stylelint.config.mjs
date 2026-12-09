export default {
  extends: ["stylelint-config-standard"],
  rules: {
    // Kanagawa palette uses camelCase names (--lotusBlue4); they are the theme's public API
    "custom-property-pattern": null,
    // Obsidian/CodeMirror class names are fixed by the app
    "selector-class-pattern": null,
    // body-prefixed selectors intentionally raise specificity over Obsidian defaults
    "no-descending-specificity": null,
  },
};