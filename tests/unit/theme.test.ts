import { describe, expect, it } from "vitest";

import { themes } from "@/config/themes";
import { contrastRatio, themeContrastPairs, themeToCssVars } from "@/lib/theme";

describe("themes", () => {
  it("maps font roles to the loaded font variables", () => {
    const vars = themeToCssVars(themes.artisan);
    expect(vars["--font-body"]).toBe("var(--font-source-serif)");
    expect(vars["--font-display"]).toBe("var(--font-source-serif)");
    expect(themeToCssVars(themes.coffee)["--font-body"]).toBe("var(--font-jost)");
  });

  it.each(Object.entries(themes))("%s meets text contrast", (_name, theme) => {
    for (const pair of themeContrastPairs(theme)) {
      expect(contrastRatio(pair.foreground, pair.background)).toBeGreaterThanOrEqual(
        pair.minimum,
      );
    }
  });
});
