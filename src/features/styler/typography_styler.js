/**
 * Chrysanthemum Gold Grid - Typography & Brand Styler
 */
const TypographyStyler = {
  style(settings = {}) {
    const paletteKey = settings.activePalette || "chrysanthemum";
    const palette = (typeof PALETTES !== "undefined" && PALETTES[paletteKey]) ? PALETTES[paletteKey] : {
      l3: "#dda034",
      l4: "#ffcb47",
      textHighlight: "#ffe27a"
    };

    const isYinYang = paletteKey === "yinYang";
    const isChrysanthemum = !isYinYang;

    // 1. Octocat Brand Logo in header
    document.querySelectorAll("svg.octicon-mark-github, .octicon-mark-github, a[aria-label*='Homepage' i] svg").forEach((el) => {
      el.style.setProperty("fill", palette.l4, "important");
      el.style.setProperty("color", palette.l4, "important");
      el.setAttribute("data-dm-text", isYinYang ? "yinyang" : "gold");
    });

    // 2. All anchor links, username, and tab labels (exclude buttons and selected items)
    document.querySelectorAll("a, a.AppHeader-context-item, .UnderlineNav-item, .UnderlineNav-item span, span.repo").forEach((el) => {
      if (el.closest(".btn-primary") || el.classList.contains("btn-primary") || el.classList.contains("btn") || el.classList.contains("selected") || el.classList.contains("js-year-link")) return;
      el.style.setProperty("color", palette.textHighlight, "important");
      el.setAttribute("data-dm-text", isYinYang ? "yinyang" : "gold");
    });

    // 3. UnderlineNav tab icons
    document.querySelectorAll(".UnderlineNav-item svg, .UnderlineNav-item .octicon").forEach((el) => {
      el.style.setProperty("fill", palette.l3, "important");
      el.style.setProperty("color", palette.l3, "important");
    });

    // 4. Tab active underline indicator
    document.querySelectorAll(".UnderlineNav-item[aria-current='page'], .UnderlineNav-item.selected").forEach((el) => {
      el.style.setProperty("border-bottom-color", palette.l3, "important");
      el.style.setProperty("color", palette.l4, "important");
    });

    // 5. Primary Buttons (White on Black for Yin Yang; Imperial Crimson for Gold if enabled)
    const enableButtons = isChrysanthemum && settings.enableCrimsonButtons !== false;
    const btnBg = isYinYang ? "#ffffff" : (enableButtons ? "#b81d42" : "#238636");
    const btnFg = isYinYang ? "#000000" : "#ffffff";
    const btnBorder = isYinYang ? "#ffffff" : (enableButtons ? "rgba(240, 246, 252, 0.1)" : "rgba(240, 246, 252, 0.1)");

    document.querySelectorAll(".btn-primary, a.btn-primary, button.btn-primary").forEach((btn) => {
      btn.style.setProperty("background-color", btnBg, "important");
      btn.style.setProperty("color", btnFg, "important");
      btn.style.setProperty("border-color", btnBorder, "important");
      btn.querySelectorAll("svg, .octicon, span").forEach((child) => {
        child.style.setProperty("fill", btnFg, "important");
        child.style.setProperty("color", btnFg, "important");
      });
    });

    // 6. Selected & Unselected Filter Items & Year Links (Native GitHub Blue / Monochrome; strictly NO crimson red box)
    const filterBg = isYinYang ? "#ffffff" : "#1f6feb";
    const filterFg = isYinYang ? "#000000" : "#ffffff";

    document.querySelectorAll(".js-year-link, .filter-item, [id^='year-link-'], a[href*='#year-']").forEach((link) => {
      link.style.removeProperty("box-shadow");
      link.style.removeProperty("text-shadow");
      const isSelected = link.classList.contains("selected") || link.getAttribute("aria-current") === "page";
      if (isSelected) {
        link.style.setProperty("background-color", filterBg, "important");
        link.style.setProperty("color", filterFg, "important");
        link.style.setProperty("font-weight", "600", "important");
        link.querySelectorAll("*").forEach((child) => {
          child.style.setProperty("color", filterFg, "important");
          child.style.setProperty("fill", filterFg, "important");
        });
      } else {
        link.style.removeProperty("background-color");
        link.style.setProperty("color", isYinYang ? "#8b949e" : "var(--cgg-text-highlight, #ffe27a)", "important");
        link.style.setProperty("font-weight", "600", "important");
        link.querySelectorAll("*").forEach((child) => {
          child.style.setProperty("color", isYinYang ? "#8b949e" : "var(--cgg-text-highlight, #ffe27a)", "important");
        });
      }
    });

    // 7. Profile Picture / Avatar styling (Pure white border & monochrome filter for Yin Yang)
    this.styleAvatar(settings);

    // 8. Activity Timeline & Milestone Illustrations styling (Monochrome black & white for Yin Yang)
    this.styleActivityTimeline(settings);

    // Clean up any repository commit pills (1K+ milestone is strictly for daily commits in tooltip)
    this.styleRepoCommits(settings);
  },

  styleAvatar(settings = {}) {
    const isYinYang = (settings.activePalette || "") === "yinYang";
    const avatarSelectors = [
      ".avatar",
      ".avatar-user",
      "img.avatar",
      "img.avatar-user",
      ".user-profile-avatar-wrapper img",
      ".js-profile-editable-area img",
      "a[itemprop='image'] img",
      ".user-profile-sticky-bar img.avatar",
      ".AppHeader-user img",
      ".AppHeader-profile .avatar",
      ".header-nav-current-user .avatar",
      "[data-hovercard-type='user'] img.avatar",
      ".avatar-circle"
    ].join(", ");

    const avatars = document.querySelectorAll(avatarSelectors);
    avatars.forEach((el) => {
      if (isYinYang) {
        const isLarge = el.classList.contains("width-full") || el.getAttribute("width") >= 60 || el.clientWidth >= 60;
        el.style.setProperty("border-color", "#ffffff", "important");
        el.style.setProperty("border", isLarge ? "3px solid #ffffff" : "2px solid #ffffff", "important");
        el.style.setProperty("box-shadow", "none", "important");
        el.style.setProperty("filter", "grayscale(100%) contrast(1.15) brightness(1.1)", "important");
      } else {
        el.style.removeProperty("border-color");
        el.style.removeProperty("border");
        el.style.removeProperty("box-shadow");
        el.style.removeProperty("filter");
      }
    });

    document.querySelectorAll(".user-profile-avatar-wrapper, a[itemprop='image']").forEach((wrap) => {
      if (isYinYang) {
        wrap.style.setProperty("border-color", "#ffffff", "important");
        wrap.style.setProperty("box-shadow", "none", "important");
      } else {
        wrap.style.removeProperty("border-color");
        wrap.style.removeProperty("box-shadow");
      }
    });
  },

  styleActivityTimeline(settings = {}) {
    const isYinYang = (settings.activePalette || "") === "yinYang";

    // 1. Language dots in repo lists and contribution activity
    const langDots = document.querySelectorAll(
      ".repo-language-color, span.repo-language-color, span[style*='background-color'][style*='border-radius']"
    );
    langDots.forEach((dot) => {
      if (isYinYang) {
        if (!dot.hasAttribute("data-cgg-orig-bg")) {
          dot.setAttribute("data-cgg-orig-bg", dot.style.backgroundColor || dot.getAttribute("style") || "");
        }
        dot.style.setProperty("background-color", "#ffffff", "important");
        dot.style.setProperty("border-color", "#ffffff", "important");
      } else {
        const orig = dot.getAttribute("data-cgg-orig-bg");
        if (orig !== null) {
          dot.style.setProperty("background-color", orig);
          dot.removeAttribute("data-cgg-orig-bg");
        } else {
          dot.style.removeProperty("background-color");
        }
        dot.style.removeProperty("border-color");
      }
    });

    // 2. Timeline activity badges (e.g. PR, commit, issue icons in activity feed)
    const badges = document.querySelectorAll(".TimelineItem-badge");
    badges.forEach((b) => {
      if (isYinYang) {
        b.style.setProperty("background-color", "#161b22", "important");
        b.style.setProperty("border-color", "#30363d", "important");
        b.style.setProperty("color", "#ffffff", "important");
        b.querySelectorAll("svg, .octicon, path").forEach((p) => {
          p.style.setProperty("fill", "#ffffff", "important");
          p.style.setProperty("color", "#ffffff", "important");
        });
      } else {
        b.style.removeProperty("background-color");
        b.style.removeProperty("border-color");
        b.style.removeProperty("color");
        b.querySelectorAll("svg, .octicon, path").forEach((p) => {
          p.style.removeProperty("fill");
          p.style.removeProperty("color");
        });
      }
    });

    // 3. Milestone cards & illustrations (e.g. first PR boat illustration card)
    const milestoneCards = document.querySelectorAll(
      ".TimelineItem-body img, .TimelineItem-body svg:not(.octicon), .contribution-activity img, .contribution-activity svg:not(.octicon), .milestone-illustration, [class*='illustration'], [class*='milestone'] img, [class*='milestone'] svg:not(.octicon)"
    );
    milestoneCards.forEach((img) => {
      if (isYinYang) {
        img.style.setProperty("filter", "grayscale(100%) contrast(1.15) brightness(1.05)", "important");
      } else {
        img.style.removeProperty("filter");
      }
    });

    // Milestone card containers with colored backgrounds
    const cardBoxes = document.querySelectorAll(
      ".TimelineItem-body .border, .TimelineItem-body .Box, .TimelineItem-body [style*='background'], .contribution-activity .border, .contribution-activity .Box, .contribution-activity [style*='background']"
    );
    cardBoxes.forEach((box) => {
      if (isYinYang) {
        box.style.setProperty("border-color", "#30363d", "important");
        box.style.setProperty("filter", "grayscale(100%) contrast(1.1)", "important");
      } else {
        box.style.removeProperty("border-color");
        box.style.removeProperty("filter");
      }
    });
  },

  styleRepoCommits(settings = {}) {
    document.querySelectorAll(".cgg-repo-1k-commit-pill").forEach((pill) => pill.remove());
    document.querySelectorAll(".cgg-commit-grand-1k").forEach((el) => el.classList.remove("cgg-commit-grand-1k"));
  }
};

if (typeof module !== "undefined" && module.exports) {
  module.exports = { TypographyStyler };
}