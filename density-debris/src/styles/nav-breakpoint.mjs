import fs from "node:fs";
import { fileURLToPath } from "node:url";

const globalCss = fileURLToPath(new URL("./global.css", import.meta.url));

// Media queries cannot read custom properties. This substitutes the
// value of --nav-breakpoint into @media conditions at build time.
export default function navBreakpoint() {
    return {
        postcssPlugin: "nav-breakpoint",
        Once(root) {
            const css = fs.readFileSync(globalCss, "utf8");
            const match = css.match(/--nav-breakpoint:\s*([^;]+);/);
            if (!match) {
                throw new Error(
                    "--nav-breakpoint is missing from src/styles/global.css",
                );
            }
            const value = match[1].trim();
            root.walkAtRules("media", (rule) => {
                rule.params = rule.params.replaceAll(
                    "var(--nav-breakpoint)",
                    value,
                );
            });
        },
    };
}
