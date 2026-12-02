import { existsSync, readFileSync } from "node:fs";
import { createServer } from "vite";
import path from "node:path";
import { fileURLToPath } from "node:url";

function createStorage() {
  const map = new Map();
  return {
    getItem(key) {
      return map.has(String(key)) ? map.get(String(key)) : null;
    },
    setItem(key, value) {
      map.set(String(key), String(value));
    },
    removeItem(key) {
      map.delete(String(key));
    },
    clear() {
      map.clear();
    },
    key(index) {
      return [...map.keys()][index] ?? null;
    },
    get length() {
      return map.size;
    },
  };
}

function createMatchMedia(query) {
  return {
    matches: false,
    media: query,
    onchange: null,
    addEventListener() {},
    removeEventListener() {},
    addListener() {},
    removeListener() {},
    dispatchEvent() {
      return false;
    },
  };
}

function installBrowserShim() {
  if (globalThis.window && globalThis.document?.createElement) {
    return;
  }

  const localStorage = createStorage();
  const sessionStorage = createStorage();
  const documentElement = {
    style: {},
    dataset: {},
    classList: { add() {}, remove() {}, contains() { return false; }, toggle() {} },
    getAttribute() {
      return null;
    },
    setAttribute() {},
  };

  const document = {
    documentElement,
    body: {
      style: {},
      appendChild(node) {
        return node;
      },
      removeChild(node) {
        return node;
      },
      children: [],
    },
    head: {
      appendChild(node) {
        return node;
      },
    },
    createElement(tag) {
      return {
        tagName: String(tag).toUpperCase(),
        style: {},
        dataset: {},
        classList: { add() {}, remove() {}, contains() { return false; }, toggle() {} },
        setAttribute() {},
        getAttribute() {
          return null;
        },
        appendChild(node) {
          return node;
        },
        removeChild(node) {
          return node;
        },
        addEventListener() {},
        removeEventListener() {},
        getBoundingClientRect() {
          return { top: 0, left: 0, right: 0, bottom: 0, width: 0, height: 0 };
        },
      };
    },
    createElementNS(_ns, tag) {
      return document.createElement(tag);
    },
    createTextNode(text) {
      return { data: String(text) };
    },
    querySelector() {
      return null;
    },
    querySelectorAll() {
      return [];
    },
    getElementById() {
      return null;
    },
    getElementsByTagName() {
      return [];
    },
    addEventListener() {},
    removeEventListener() {},
    defaultView: null,
    visibilityState: "visible",
    readyState: "complete",
  };

  const window = {
    document,
    localStorage,
    sessionStorage,
    matchMedia: createMatchMedia,
    getComputedStyle() {
      return {
        getPropertyValue() {
          return "";
        },
      };
    },
    requestAnimationFrame(fn) {
      return setTimeout(fn, 16);
    },
    cancelAnimationFrame(id) {
      clearTimeout(id);
    },
    addEventListener() {},
    removeEventListener() {},
    location: { hash: "#fox", href: "http://127.0.0.1:5173/#fox", pathname: "/", search: "" },
    history: { pushState() {}, replaceState() {} },
    navigator: { userAgent: "node-fox-visit-verify" },
    innerWidth: 1280,
    innerHeight: 800,
    devicePixelRatio: 1,
    CSS: { supports() { return false; } },
    self: null,
  };
  window.self = window;
  document.defaultView = window;

  function defineGlobal(name, value) {
    try {
      globalThis[name] = value;
    } catch {
      try {
        Object.defineProperty(globalThis, name, {
          configurable: true,
          writable: true,
          value,
        });
      } catch {
        /* some host getters (navigator) cannot be replaced */
      }
    }
  }

  defineGlobal("window", window);
  defineGlobal("document", document);
  defineGlobal("localStorage", localStorage);
  defineGlobal("sessionStorage", sessionStorage);
  defineGlobal("navigator", window.navigator);
  defineGlobal("HTMLElement", class HTMLElement {});
  defineGlobal("Element", class Element {});
  defineGlobal(
    "Node",
    class Node {
      static ELEMENT_NODE = 1;
    },
  );
  defineGlobal("SVGElement", class SVGElement {});
  defineGlobal(
    "MutationObserver",
    class {
      observe() {}
      disconnect() {}
      takeRecords() {
        return [];
      }
    },
  );
  defineGlobal("requestAnimationFrame", window.requestAnimationFrame);
  defineGlobal("cancelAnimationFrame", window.cancelAnimationFrame);
  defineGlobal("getComputedStyle", window.getComputedStyle);
  defineGlobal("matchMedia", window.matchMedia);
}

installBrowserShim();

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const vite = await createServer({
  root,
  configFile: path.join(root, "vite.config.ts"),
  server: { middlewareMode: true, hmr: false, watch: null },
  appType: "custom",
  logLevel: "error",
});

try {
  const foxMod = await vite.ssrLoadModule("/src/verify/foxVisitModes.tsx");
  const foodMod = await vite.ssrLoadModule("/src/verify/foodPeriodPlacement.tsx");
  const sourceMod = await vite.ssrLoadModule("/src/verify/sourceDialog.tsx");
  const foxFailures = foxMod.runFoxVisitModeChecks();
  const foodFailures = foodMod.runFoodPeriodPlacementChecks();
  const sourceFailures = sourceMod.runSourceDialogChecks();
  let failed = false;
  if (foxFailures.length > 0) {
    failed = true;
    console.error("fox visit mode render checks failed:");
    for (const failure of foxFailures) {
      console.error(`- ${failure}`);
    }
  } else {
    console.log("fox visit mode render checks passed");
    console.log("- Fox uses a public-transport main timeline, with the 東北本線＋市民巴士 schedule and KKday 23981 in 補充, not 自行前往／報團前往 tabs");
    console.log("- Ginzan still renders 自行前往／報團前往 tabs, with no extra visit-mode checkbox");
    console.log("- Ginzan defaults to the tour; saved dayId:visit:attractionId wins");
    console.log("- only the selected Ginzan itinerary is shown, consistently across that attraction's periods");
    console.log("- depart-time checkboxes stay inline; Ginzan food stays in 下午／晚上, not at the page top");
    console.log("- days without a self/tour pair do not get empty tabs");
  }
  if (foodFailures.length > 0) {
    failed = true;
    console.error("food period placement checks failed:");
    for (const failure of foodFailures) {
      console.error(`- ${failure}`);
    }
  } else {
    console.log("food period placement checks passed");
    console.log("- food cards stay inside 早上／下午／晚上, not at the page top");
    console.log("- Ginzan restaurants are not at the page top and are no longer labelled 早上; afternoon snacks and evening Sendai dinner are used instead");
    console.log("- restaurant and food cards are full width, with a checkbox to select that slot");
    console.log("- Ginzan 1/11 food cards render local PNG photos labelled as 參考圖, with no remote hotlinks");
  }
  if (sourceFailures.length > 0) {
    failed = true;
    console.error("source dialog checks failed:");
    for (const failure of sourceFailures) {
      console.error(`- ${failure}`);
    }
  } else {
    console.log("source dialog checks passed");
    console.log("- each day keeps a compact 參考來源 control that opens a dialog");
    console.log("- source titles and URLs stay inside the dialog, not in the main timeline body");
  }

  const photoAssets = [
    "tama-konnyaku.png",
    "tama-konnyaku.webp",
    "oroshi-soba.png",
    "oroshi-soba.webp",
    "kurumi-mochi.png",
    "kurumi-mochi.webp",
    "sendai-gyutan.png",
  ];
  const missingPhotos = photoAssets.filter((name) => !existsSync(path.join(root, "public/food", name)));
  if (missingPhotos.length > 0) {
    failed = true;
    console.error("Ginzan local food assets missing:");
    for (const name of missingPhotos) {
      console.error(`- public/food/${name}`);
    }
  } else {
    console.log("Ginzan local food assets exist under public/food (PNG src plus webp)");
  }

  const css = readFileSync(path.join(root, "src/index.css"), "utf8");
  const hasMobileGap = css.includes("--stack-gap: 1.75rem");
  const hasDesktopGap = css.includes("--stack-gap: 2.15rem");
  const listUsesGap = /\.food-banner-list\s*\{[^}]*gap:\s*var\(--stack-gap\);[^}]*margin-top:\s*0;/.test(css);
  if (!hasMobileGap || !hasDesktopGap || !listUsesGap) {
    failed = true;
    console.error("container spacing rule is missing or stacked margins were not cleared:");
    if (!hasMobileGap) console.error("- expected --stack-gap: 1.75rem for mobile");
    if (!hasDesktopGap) console.error("- expected --stack-gap: 2.15rem from 40rem");
    if (!listUsesGap) console.error("- food-banner-list should use gap: var(--stack-gap) and margin-top: 0");
  } else {
    console.log("container spacing uses --stack-gap (1.75rem mobile / 2.15rem desktop) without stacked list margins");
  }

  if (failed) {
    process.exitCode = 1;
  }
} finally {
  await vite.close();
}
