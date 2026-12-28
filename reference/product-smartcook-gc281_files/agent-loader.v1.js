(function () {
  // IMPORTANT:
  // Do NOT hardcode domains here. This loader should work on any host (dev/prod)
  // by deriving the base origin from the <script src="...agent-loader.v1.js"> tag.

  // Read the webId from the script tag that loaded THIS file
  var SCRIPT_EL = document.currentScript;
  var WEB_ID = SCRIPT_EL ? SCRIPT_EL.getAttribute("data-web-id") : null;
  
  // Log webId for debugging
  if (!WEB_ID) {
    console.warn("[agent] WARNING: No data-web-id attribute found on script tag. Chatbot may not work correctly.");
    console.warn("[agent] Make sure your script tag includes: data-web-id=\"YOUR_WEB_ID\"");
  } else {
    console.log("[agent] Loader initialized with webId:", WEB_ID);
  }

  // Derive base origin from the loader script URL
  var baseOrigin = null;
  try {
    if (SCRIPT_EL && SCRIPT_EL.src) {
      baseOrigin = new URL(SCRIPT_EL.src).origin;
    }
  } catch (e) {
    baseOrigin = null;
  }

  // Fallback: if we can't detect script origin (e.g., unusual embedding), use current origin.
  // Note: This may not match the API host if embedding on a different domain, but is better than hardcoding.
  if (!baseOrigin) {
    baseOrigin = window.location.origin;
  }

  // Cache-bust to ensure latest widget + embed UI loads after updates.
  // Bump this value whenever you change agent-main or embed.html.
  var CACHE_BUST = "2026-10-10-lead-chats";
  var MAIN_BUNDLE_URL = baseOrigin + "/iframe/agent-main.v1.js?v=" + encodeURIComponent(CACHE_BUST);
  var AGENT_URL = baseOrigin + "/iframe/embed.html?v=" + encodeURIComponent(CACHE_BUST);

  function loadScript(src, onload) {
    var s = document.createElement("script");
    s.src = src;
    s.async = true;
    s.onload = function() {
      console.log("[agent] Successfully loaded:", src);
      if (onload) onload();
    };
    s.onerror = function() {
      console.error("[agent] FAILED to load script:", src);
      console.error("[agent] Check if the server is running and CORS is configured correctly.");
      console.error("[agent] Expected URL:", baseOrigin + "/iframe/agent-main.v1.js");
    };
    document.head.appendChild(s);
  }

  function onDomReady(fn){
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", fn, { once:true });
    } else { fn(); }
  }

  function tryInit(maxTries, delayMs){
    var tries = 0;
    (function tick(){
      if (window.AgentInitializer && typeof window.AgentInitializer.init === "function") {
        // API base URL should be where this loader is hosted (not the website being embedded into)
        var apiBase = baseOrigin;
        
        window.AgentInitializer.init({
          agentRenderURL: AGENT_URL,
          rootId: "YourAgent-root",
          theme: { buttonBg: "#2563eb", buttonFg: "#fff" },
          options: { autoOpen: false, position: "bottom-right" },
          webId: WEB_ID,
          apiBase: apiBase  // Pass API base so agent-main can use it
        });
        console.log("[agent] init called with webId:", WEB_ID, "apiBase:", apiBase);
        return;
      }
      if (++tries >= maxTries) {
        console.error("[agent] main bundle missing or not ready after retries");
        return;
      }
      setTimeout(tick, delayMs);
    })();
  }

  // 1) load main bundle -> 2) wait for DOM -> 3) try to init
  loadScript(MAIN_BUNDLE_URL, function () {
    onDomReady(function(){ tryInit(50, 100); });
  });
})();
