import { StrictMode } from "react";
import { createRoot, Root } from "react-dom/client";
import { App } from "./App";
import { configureHaTransport, HassLike } from "./api/client";
import cssText from "./index.css?inline";

function resolveHaDarkMode(hass: HassLike | null): boolean {
  if (typeof hass?.themes?.darkMode === "boolean") {
    return hass.themes.darkMode;
  }
  return typeof window !== "undefined" && Boolean(window.matchMedia?.("(prefers-color-scheme: dark)").matches);
}

class LifeDvrPanel extends HTMLElement {
  private _hass: HassLike | null = null;
  private _narrow = false;
  private _darkMode = true;
  private _themeName = "";
  private _userName = "";
  private _root: Root | null = null;
  private _mountNode: HTMLDivElement | null = null;

  constructor() {
    super();
    const shadow = this.attachShadow({ mode: "open" });
    const style = document.createElement("style");
    style.textContent = cssText;
    const container = document.createElement("div");
    container.className = "dvr-root";
    const initialDark = resolveHaDarkMode(null);
    this._darkMode = initialDark;
    container.setAttribute("data-ha-theme", initialDark ? "dark" : "light");
    shadow.appendChild(style);
    shadow.appendChild(container);
    this._mountNode = container;
  }

  private applyThemeAttr(dark: boolean) {
    const mode = dark ? "dark" : "light";
    // Never mutate host attributes inside CustomElement constructor().
    this.setAttribute("data-ha-theme", mode);
    this._mountNode?.setAttribute("data-ha-theme", mode);
  }

  set hass(value: HassLike | null) {
    const firstAuth = !this._hass && Boolean(value);
    const nextDark = resolveHaDarkMode(value);
    const nextTheme = value?.themes?.theme || "";
    const nextUser = value?.user?.name || "";
    const changed =
      firstAuth ||
      nextDark !== this._darkMode ||
      nextTheme !== this._themeName ||
      nextUser !== this._userName;

    this._hass = value;
    this._darkMode = nextDark;
    this._themeName = nextTheme;
    this._userName = nextUser;
    this.applyThemeAttr(nextDark);
    configureHaTransport(() => this._hass);

    if (changed) {
      this.render();
    }
  }

  set narrow(value: boolean) {
    const next = Boolean(value);
    if (this._narrow !== next) {
      this._narrow = next;
      this.render();
    }
  }

  set panel(_value: unknown) {
    // Accepted for Home Assistant custom panel contract compatibility.
  }

  connectedCallback() {
    configureHaTransport(() => this._hass);
    if (!this._root && this._mountNode) {
      this._root = createRoot(this._mountNode);
    }
    this.applyThemeAttr(resolveHaDarkMode(this._hass));
    this.render();
  }

  disconnectedCallback() {
    if (this._root) {
      this._root.unmount();
      this._root = null;
    }
    configureHaTransport(null);
  }

  private render() {
    if (!this._root || !this._hass) {
      return;
    }
    this._root.render(
      <StrictMode>
        <App
          haMode
          haUser={this._hass.user?.name || "Home Assistant"}
          haNarrow={this._narrow}
          onToggleMenu={() => {
            this.dispatchEvent(
              new CustomEvent("hass-toggle-menu", {
                bubbles: true,
                composed: true,
              })
            );
          }}
        />
      </StrictMode>
    );
  }
}

if (!customElements.get("life-dvr-panel")) {
  customElements.define("life-dvr-panel", LifeDvrPanel);
}
