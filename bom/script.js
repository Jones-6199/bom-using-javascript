// BOM : BROWSER OBJECT MODEL
const BOM = {

  getLocationInfo() {
    return {
      href: window.location.href,
      protocol: window.location.protocol,
      host: window.location.host,
      pathname: window.location.pathname,
      search: window.location.search,
      hash: window.location.hash,
    };
  },
  redirect(url, target = "_self") {
    if (target === "_self") window.location.href = url;
    else window.open(url, target);
  },
  reload(force = false) {
    window.location.reload(force);
  },

  go(delta) { window.history.go(delta); },
  back() { window.history.back(); },
  forward() { window.history.forward(); },
  pushState(state, title, url) {
    window.history.pushState(state, title || "", url || null);
  },
  replaceState(state, title, url) {
    window.history.replaceState(state, title || "", url || null);
  },

  getNavigatorInfo() {
    return {
      userAgent: navigator.userAgent,
      platform: navigator.platform,
      language: navigator.language,
      onLine: navigator.onLine,
    };
  },

  getScreenInfo() {
    return {
      width: screen.width,
      height: screen.height,
      availWidth: screen.availWidth,
      availHeight: screen.availHeight,
      pixelRatio: window.devicePixelRatio || 1,
    };
  },

  setTimeoutPromise(fn, ms) {
    return new Promise(resolve => {
      const id = setTimeout(() => resolve(fn()), ms);
    });
  },
  setIntervalHandle(fn, ms) {
    const id = setInterval(fn, ms);
    return {
      id,
      clear: () => clearInterval(id),
    };
  },

  openPopup(url, name = "_blank", features = "noopener,noreferrer") {
    return window.open(url, name, features);
  },

  setCookie(name, value, days = 7, path = "/") {
    const expires = new Date(Date.now() + days * 864e5).toUTCString();
    document.cookie = `${encodeURIComponent(name)}=${encodeURIComponent(value)}; expires=${expires}; path=${path}`;
  },
  getCookie(name) {
    const cookies = document.cookie.split("; ").reduce((acc, pair) => {
      const [k, v] = pair.split("=");
      acc[decodeURIComponent(k)] = decodeURIComponent(v);
      return acc;
    }, {});
    return cookies[name];
  },
  deleteCookie(name, path = "/") {
    document.cookie = `${encodeURIComponent(name)}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=${path}`;
  },

  storage: {
    set(key, value, session = false) {
      const s = session ? sessionStorage : localStorage;
      s.setItem(key, JSON.stringify(value));
    },
    get(key, session = false) {
      const s = session ? sessionStorage : localStorage;
      const v = s.getItem(key);
      return v ? JSON.parse(v) : null;
    },
    remove(key, session = false) {
      const s = session ? sessionStorage : localStorage;
      s.removeItem(key);
    },
    clear(session = false) {
      const s = session ? sessionStorage : localStorage;
      s.clear();
    }
  },

  onResize(handler) {
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  },
  onOnlineStatus(handler) {
    window.addEventListener("online", () => handler(true));
    window.addEventListener("offline", () => handler(false));
    return () => {
      window.removeEventListener("online", () => handler(true));
      window.removeEventListener("offline", () => handler(false));
    };
  }
};


console.log("Location:", BOM.getLocationInfo());
console.log("Navigator:", BOM.getNavigatorInfo());
console.log("Screen:", BOM.getScreenInfo());

op() to remove listener
