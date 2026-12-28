(function () {
  // Version: 1.1.1 - Fixed syntax error at line 215, async loading optimized
  // Cache bust: 2024-12-19
  var root, panel, iframe, btn, teaserShadowHost = null, isOpen = false;
  var currentWebId = null;
  var currentLauncherPosition = "bottom-right";
  var teaserDismissedThisVisit = false;
  function css(el, styles) { Object.assign(el.style, styles); }

  var TEASER_SHADOW_CSS = [
    "@keyframes agent-launcher-teaser-bounce{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}",
    ".agent-launcher-teaser{pointer-events:auto;max-width:min(320px,calc(100vw - 48px));width:max-content;background:#fff !important;border-radius:14px;padding:16px 16px 14px;box-shadow:0 8px 28px rgba(15,23,42,.18);border:1px solid rgba(15,23,42,.06);font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;box-sizing:border-box;margin:0;animation:agent-launcher-teaser-bounce 2s ease-in-out infinite;}",
    ".agent-launcher-teaser-close{position:absolute;top:8px;right:10px;width:24px;height:24px;border:none !important;background:transparent !important;color:#64748b !important;font-size:18px !important;line-height:1 !important;cursor:pointer;padding:0 !important;margin:0 !important;box-shadow:none !important;}",
    ".agent-launcher-teaser-msg{margin:0 28px 12px 0 !important;padding:0 !important;color:#1e293b !important;font-size:14px !important;line-height:1.45 !important;font-weight:500 !important;background:transparent !important;border:none !important;}",
    ".agent-launcher-teaser-cta{display:block;width:100%;border:none !important;border-radius:10px;padding:10px 14px !important;background:#334155 !important;color:#fff !important;font-size:13px !important;font-weight:600 !important;cursor:pointer;margin:0 !important;box-shadow:none !important;text-transform:none !important;letter-spacing:normal !important;}",
    ".agent-launcher-teaser-cta:hover{background:#1e293b !important;}"
  ].join("");

  function ensureWidgetIsolationStyles(rootId) {
    var id = rootId || "YourAgent-root";
    var styleId = "agent-widget-isolation-styles";
    if (document.getElementById(styleId)) return;
    var style = document.createElement("style");
    style.id = styleId;
    style.textContent = [
      "#" + id + "{box-sizing:border-box;}",
      "#" + id + " *{box-sizing:border-box !important;}",
      "#" + id + " > button{position:fixed !important;width:64px !important;height:64px !important;min-width:64px !important;min-height:64px !important;max-width:64px !important;max-height:64px !important;padding:0 !important;margin:0 !important;border-radius:50% !important;display:flex !important;align-items:center !important;justify-content:center !important;overflow:hidden !important;box-shadow:0 8px 24px rgba(0,0,0,.25) !important;cursor:pointer !important;font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif !important;text-transform:none !important;letter-spacing:normal !important;line-height:normal !important;}",
      "#" + id + " > button img{display:block !important;width:100% !important;height:100% !important;max-width:100% !important;max-height:100% !important;object-fit:contain !important;border:none !important;padding:4px !important;margin:0 !important;}",
      "#" + id + " > div{position:fixed !important;z-index:2147483000 !important;box-sizing:border-box !important;}",
      "#" + id + " iframe{display:block !important;width:100% !important;height:100% !important;border:none !important;margin:0 !important;padding:0 !important;}"
    ].join("");
    document.head.appendChild(style);
  }

  var DEFAULT_LAUNCHER_TEASER_MESSAGE = "How can I help you?";
  var DEFAULT_LAUNCHER_TEASER_BUTTON = "Learn more";

  function defaultLauncherTeaser() {
    return {
      enabled: true,
      message: DEFAULT_LAUNCHER_TEASER_MESSAGE,
      buttonText: DEFAULT_LAUNCHER_TEASER_BUTTON
    };
  }

  function eventInsideTeaser(e) {
    if (!teaserShadowHost) return false;
    var path = typeof e.composedPath === "function" ? e.composedPath() : [];
    return path.indexOf(teaserShadowHost) !== -1;
  }

  function parseLauncherTeaser(data) {
    if (!data) return defaultLauncherTeaser();
    if (data.STG_LAUNCHER_TEASER && typeof data.STG_LAUNCHER_TEASER === "object") {
      var objMsg = String(data.STG_LAUNCHER_TEASER.message || "").trim();
      return {
        enabled: !!data.STG_LAUNCHER_TEASER.enabled || !!objMsg,
        message: objMsg,
        buttonText: String(data.STG_LAUNCHER_TEASER.buttonText || "").trim()
      };
    }
    if (data.STG_LAUNCHER_TEASER_ENABLED !== undefined && data.STG_LAUNCHER_TEASER_ENABLED !== null) {
      var teaserMsg = String(data.STG_LAUNCHER_TEASER_MSG || "").trim();
      var teaserEnabled = data.STG_LAUNCHER_TEASER_ENABLED === true
        || data.STG_LAUNCHER_TEASER_ENABLED === 1
        || data.STG_LAUNCHER_TEASER_ENABLED === "1";
      return {
        enabled: teaserEnabled || !!teaserMsg,
        message: teaserMsg,
        buttonText: String(data.STG_LAUNCHER_TEASER_BTN || "").trim()
      };
    }
    var raw = data.STG_TAGS || data.sTagJSON || "";
    if (!raw) return defaultLauncherTeaser();
    try {
      var parsed = typeof raw === "string" ? JSON.parse(raw) : raw;
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed) && parsed.launcherTeaser) {
        var lt = parsed.launcherTeaser;
        return {
          enabled: !!lt.enabled,
          message: String(lt.message || "").trim(),
          buttonText: String(lt.buttonText || "").trim()
        };
      }
    } catch (e) { /* ignore */ }
    return defaultLauncherTeaser();
  }

  function isTeaserDismissed() {
    return teaserDismissedThisVisit;
  }

  function setTeaserDismissed() {
    teaserDismissedThisVisit = true;
  }

  function positionLauncherTeaser(position) {
    if (!teaserShadowHost) return;
    teaserShadowHost.style.bottom = "96px";
    if (position === "bottom-left" || position === "left") {
      teaserShadowHost.style.left = "24px";
      teaserShadowHost.style.right = "auto";
    } else {
      teaserShadowHost.style.right = "24px";
      teaserShadowHost.style.left = "auto";
    }
  }

  function hideLauncherTeaser(persist) {
    if (!teaserShadowHost) return;
    teaserShadowHost.style.display = "none";
    if (persist) setTeaserDismissed();
  }

  function showLauncherTeaser() {
    if (!teaserShadowHost || isTeaserDismissed()) return;
    teaserShadowHost.style.display = "block";
    positionLauncherTeaser(currentLauncherPosition);
  }

  function removeLauncherTeaser() {
    if (teaserShadowHost && teaserShadowHost.parentNode) {
      teaserShadowHost.parentNode.removeChild(teaserShadowHost);
    }
    teaserShadowHost = null;
  }

  function applyLauncherTeaser(teaser, position) {
    removeLauncherTeaser();
    if (!teaser || !teaser.enabled || !teaser.message || isTeaserDismissed()) return;

    var host = document.createElement("div");
    host.id = "agent-launcher-teaser-host";
    host.setAttribute("data-ftt-agent", "launcher-teaser");
    css(host, {
      position: "fixed",
      zIndex: "2147482999",
      display: "block",
      pointerEvents: "none",
      margin: "0",
      padding: "0",
      border: "none",
      background: "transparent",
      width: "auto",
      height: "auto"
    });

    var shadow = host.attachShadow({ mode: "open" });
    var style = document.createElement("style");
    style.textContent = TEASER_SHADOW_CSS;
    shadow.appendChild(style);

    var bubble = document.createElement("div");
    bubble.className = "agent-launcher-teaser";
    bubble.setAttribute("role", "dialog");
    bubble.setAttribute("aria-label", "Chat assistant message");

    var closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "agent-launcher-teaser-close";
    closeBtn.setAttribute("aria-label", "Dismiss message");
    closeBtn.textContent = "\u00d7";
    closeBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      hideLauncherTeaser(true);
    });

    var msg = document.createElement("p");
    msg.className = "agent-launcher-teaser-msg";
    msg.textContent = teaser.message;

    bubble.appendChild(closeBtn);
    bubble.appendChild(msg);

    if (teaser.buttonText) {
      var cta = document.createElement("button");
      cta.type = "button";
      cta.className = "agent-launcher-teaser-cta";
      cta.textContent = teaser.buttonText;
      cta.addEventListener("click", function (e) {
        e.stopPropagation();
        openPanel();
      });
      bubble.appendChild(cta);
    }

    shadow.appendChild(bubble);
    teaserShadowHost = host;
    positionLauncherTeaser(position);
    document.body.appendChild(host);
  }
  
  // Load Font Awesome if not already loaded
  function ensureFontAwesome() {
    if (document.querySelector('link[href*="font-awesome"]') || document.querySelector('link[href*="fontawesome"]')) {
      return; // Already loaded
    }
    var link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css";
    link.integrity = "sha512-iecdLmaskl7CVkqkXNQ/ZH/XLlvWZOJyj7Yy7tcenmpD1ypASozpmT/E0iPtmFIB46ZmdtAc9eNBvH0H/ZpiBw==";
    link.crossOrigin = "anonymous";
    link.referrerPolicy = "no-referrer";
    document.head.appendChild(link);
  }

  function parseWidgetIconValue(value) {
    var normalizedIcon = value ? String(value).trim() : "";
    var iconColour = null;
    var lower = normalizedIcon.toLowerCase();
    var idx = lower.indexOf("|colour:");
    if (idx !== -1) {
      iconColour = normalizedIcon.substring(idx + 8).trim();
      normalizedIcon = normalizedIcon.substring(0, idx).trim();
    }
    return { normalizedIcon: normalizedIcon, iconColour: iconColour };
  }

  function resolveIconColor(data) {
    if (!data) return "#ffffff";
    var direct = data.STG_ICON_COLOUR || data.sIconColour || data.IconColour || data.icon_colour || data.icon_color;
    if (direct) return direct;
    var widget = data.STG_FLOAT_WIDGET || data.STG_CHAT_IMAGE || "";
    var parsed = parseWidgetIconValue(widget);
    return parsed.iconColour || "#ffffff";
  }

  function applyIconColorToButton(button, color) {
    if (!button || !color) return;
    var icons = button.querySelectorAll("i");
    for (var j = 0; j < icons.length; j++) {
      icons[j].style.color = color;
    }
  }

  /**
   * Launcher runs on the customer site; chat UI runs in an iframe on the chatbot host.
   * Relative paths (/uploads/...) must resolve against apiBase, not window.location.
   */
  function resolveWidgetMediaUrl(raw, apiBase) {
    var url = raw ? String(raw).trim() : "";
    if (!url) return "";
    var lower = url.toLowerCase();
    if (lower.indexOf("icon:") === 0) return url;
    if (lower.indexOf("data:") === 0) return url;
    if (/^http:\/\//i.test(url)) {
      var base = apiBase ? String(apiBase).replace(/\/+$/, "") : "";
      var pageHttps = typeof location !== "undefined" && location.protocol === "https:";
      if (pageHttps || (base && base.indexOf("https://") === 0)) {
        url = "https://" + url.substring(7);
      }
    }
    if (/^https?:\/\//i.test(url)) return url;
    var base = apiBase ? String(apiBase).replace(/\/+$/, "") : "";
    if (!base) return url;
    if (url.charAt(0) === "/") return base + url;
    return base + "/" + url.replace(/^\.?\//, "");
  }

  var DEFAULT_CHATBOT_LOGO_PATH = "/assets/img/ftt-chatboat-logo.svg";

  function defaultLauncherIcon(apiBase) {
    return resolveWidgetMediaUrl(DEFAULT_CHATBOT_LOGO_PATH, apiBase);
  }

  function normalizeLauncherIcon(raw, apiBase) {
    var value = raw ? String(raw).trim() : "";
    if (!value || value.toLowerCase().indexOf("icon:") === 0) {
      return defaultLauncherIcon(apiBase);
    }
    if (
      value.toLowerCase().indexOf("ftt-chatboat-logo.png") !== -1 ||
      value.toLowerCase().indexOf("ftt-chatboat-icon.svg") !== -1
    ) {
      return defaultLauncherIcon(apiBase);
    }
    return value;
  }

  function applyLauncherImageStyles(btn, img) {
    img.style.width = "100%";
    img.style.height = "100%";
    img.style.objectFit = "contain";
    img.style.borderRadius = "50%";
    img.style.display = "block";
    img.style.padding = "8px";
    img.style.boxSizing = "border-box";
    if (btn) btn.style.background = "#ffffff";
  }

  function createButton(theme, position, widgetIcon, iconColor, mediaApiBase) {
    var iconFg = iconColor || "#ffffff";
    var b = document.createElement("button");
    b.type = "button";
    b.setAttribute("aria-label", "Open chat");
    
    // CRITICAL: Normalize widgetIcon FIRST (strip |colour:#hex suffix if present)
    var parsedWidget = parseWidgetIconValue(widgetIcon || "");
    var normalizedIcon = parsedWidget.normalizedIcon;
    if (parsedWidget.iconColour && (!iconColor || iconColor === "#ffffff")) {
      iconFg = parsedWidget.iconColour;
    }
    var isIconFormat = false;
    
    // ABSOLUTE CHECK: If normalizedIcon contains "icon:" (case-insensitive), it's an icon
    if (normalizedIcon) {
      var lowerIcon = normalizedIcon.toLowerCase();
      isIconFormat = lowerIcon.indexOf("icon:") !== -1;
      
      console.log("[agent] ====== BUTTON CREATION START ======");
      console.log("[agent] widgetIcon raw:", JSON.stringify(widgetIcon));
      console.log("[agent] normalizedIcon:", JSON.stringify(normalizedIcon));
      console.log("[agent] lowerIcon:", lowerIcon);
      console.log("[agent] isIconFormat:", isIconFormat);
      
      if (isIconFormat) {
        console.log("[agent] ✅ DETECTED ICON FORMAT - Will create <i> tag, NOT <img> tag");
      } else {
        console.log("[agent] ⚠️ NOT icon format - Will check if valid image URL");
      }
    }
    
    // Add MutationObserver to prevent any img tags with icon: prefix from being added
    var imgObserver = new MutationObserver(function(mutations) {
      mutations.forEach(function(mutation) {
        mutation.addedNodes.forEach(function(node) {
          if (node.nodeName === "IMG") {
            var imgSrc = node.src || node.getAttribute("src") || "";
            if (imgSrc && (imgSrc.indexOf("icon:") !== -1 || imgSrc.toLowerCase().indexOf("icon:") !== -1)) {
              console.error("[agent] 🚨 BLOCKED: Attempted to add img with icon: prefix! src was:", imgSrc);
              node.remove();
              // Replace with Font Awesome icon if we have the icon class
              if (widgetIcon && widgetIcon.toLowerCase().indexOf("icon:") !== -1) {
                var iconClass = widgetIcon.replace(/^icon:/i, "").trim();
                var iconEl = document.createElement("i");
                iconEl.className = "fas " + iconClass;
                iconEl.style.fontSize = "24px";
                iconEl.style.color = iconFg;
                iconEl.style.display = "flex";
                iconEl.style.alignItems = "center";
                iconEl.style.justifyContent = "center";
                iconEl.style.width = "100%";
                iconEl.style.height = "100%";
                b.appendChild(iconEl);
                console.log("[agent] ✅ Replaced blocked img with Font Awesome icon:", iconClass);
              } else {
                // Replace with default SVG
                b.innerHTML = `
                  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="white" stroke-width="2">
                    <path d="M4 5h16a1 1 0 011 1v10a1 1 0 01-1 1H7l-4 4V6a1 1 0 011-1z"/>
                    <line x1="8" y1="11" x2="16" y2="11" stroke="white" stroke-width="2" stroke-cap="round"/>
                  </svg>
                `;
              }
            }
          }
        });
      });
    });
    imgObserver.observe(b, { childList: true, subtree: true });
    
    // Use the normalized icon and isIconFormat from above
    if (normalizedIcon && isIconFormat) {
      // Icon format - create Font Awesome icon
      console.log("[agent] ✅ Icon format detected, creating Font Awesome icon");
      ensureFontAwesome();
      var iconClass = normalizedIcon.replace(/^icon:/i, "").trim();
      var iconClassFull = "fas " + iconClass;
      
      function createIcon() {
        b.innerHTML = "";
        var iconEl = document.createElement("i");
        iconEl.className = iconClassFull;
        iconEl.style.fontSize = "24px";
        iconEl.style.color = iconFg;
        iconEl.style.display = "flex";
        iconEl.style.alignItems = "center";
        iconEl.style.justifyContent = "center";
        iconEl.style.width = "100%";
        iconEl.style.height = "100%";
        b.appendChild(iconEl);
      }
      
      var faLoaded = document.querySelector('link[href*="font-awesome"]') || document.querySelector('link[href*="fontawesome"]');
      if (faLoaded) {
        createIcon();
      } else {
        var checkInterval = setInterval(function() {
          var faLink = document.querySelector('link[href*="font-awesome"]') || document.querySelector('link[href*="fontawesome"]');
          if (faLink) {
            clearInterval(checkInterval);
            setTimeout(createIcon, 100);
          }
        }, 50);
        setTimeout(function() {
          clearInterval(checkInterval);
          createIcon();
        }, 1000);
      }
    } else if (normalizedIcon && !isIconFormat) {
      normalizedIcon = resolveWidgetMediaUrl(normalizedIcon, mediaApiBase);
      // Regular image URL - check if valid, otherwise use default
      if (normalizedIcon.toLowerCase().indexOf("icon:") !== -1) {
        // Safety: if icon: prefix found, use default SVG
        b.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="white" stroke-width="2"><path d="M4 5h16a1 1 0 011 1v10a1 1 0 01-1 1H7l-4 4V6a1 1 0 011-1z"/><line x1="8" y1="11" x2="16" y2="11" stroke="white" stroke-width="2" stroke-cap="round"/></svg>';
      } else if (normalizedIcon.startsWith("http://") || normalizedIcon.startsWith("https://") || normalizedIcon.startsWith("data:") || normalizedIcon.startsWith("/")) {
        // FINAL SAFETY: Double check it's not icon: prefix before creating img
        if (normalizedIcon.toLowerCase().indexOf("icon:") === -1) {
          var img = document.createElement("img");
          img.src = normalizedIcon;
          img.alt = "Chat";
          applyLauncherImageStyles(b, img);
          img.onerror = function() {
            b.style.background = (theme && theme.buttonBg) || "#2563eb";
            b.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="white" stroke-width="2"><path d="M4 5h16a1 1 0 011 1v10a1 1 0 01-1 1H7l-4 4V6a1 1 0 011-1z"/><line x1="8" y1="11" x2="16" y2="11" stroke="white" stroke-width="2" stroke-cap="round"/></svg>';
          };
          b.appendChild(img);
        } else {
          // Blocked - use default SVG
          console.error("[agent] 🚨 BLOCKED: Prevented img creation with icon: prefix!");
          b.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="white" stroke-width="2"><path d="M4 5h16a1 1 0 011 1v10a1 1 0 01-1 1H7l-4 4V6a1 1 0 011-1z"/><line x1="8" y1="11" x2="16" y2="11" stroke="white" stroke-width="2" stroke-cap="round"/></svg>';
        }
      } else {
        // Invalid format - use default SVG
        b.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="white" stroke-width="2"><path d="M4 5h16a1 1 0 011 1v10a1 1 0 01-1 1H7l-4 4V6a1 1 0 011-1z"/><line x1="8" y1="11" x2="16" y2="11" stroke="white" stroke-width="2" stroke-cap="round"/></svg>';
      }
    } else {
      // No widgetIcon - use default SVG
      b.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="white" stroke-width="2"><path d="M4 5h16a1 1 0 011 1v10a1 1 0 01-1 1H7l-4 4V6a1 1 0 011-1z"/><line x1="8" y1="11" x2="16" y2="11" stroke="white" stroke-width="2" stroke-cap="round"/></svg>';
    }
    
    var usesImageLogo = normalizedIcon && !isIconFormat &&
      normalizedIcon.toLowerCase().indexOf("icon:") === -1 &&
      (normalizedIcon.startsWith("http://") || normalizedIcon.startsWith("https://") ||
       normalizedIcon.startsWith("data:") || normalizedIcon.startsWith("/"));

    css(b, {
      position: "fixed",
      zIndex: "2147483000",
      width: "64px",
      height: "64px",
      borderRadius: "50%",
      border: "none",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      boxShadow: "0 8px 24px rgba(0,0,0,.25)",
      cursor: "pointer",
      bottom: "20px",
      right: position === "bottom-left" || position === "left" ? "" : "20px",
      left: position === "bottom-left" || position === "left" ? "20px" : "",
      background: usesImageLogo ? "#ffffff" : ((theme && theme.buttonBg) || "#2563eb"),
      color: (theme && theme.buttonFg) || "#fff",
      padding: widgetIcon ? "0" : "0",
      overflow: "hidden"
    });

    if (usesImageLogo) {
      var launcherImg = b.querySelector("img");
      if (launcherImg) applyLauncherImageStyles(b, launcherImg);
    }
    
    // FINAL SAFETY CHECK: After button is fully created, scan for any img tags with icon: prefix
    setTimeout(function() {
      var allImgs = b.querySelectorAll("img");
      for (var i = 0; i < allImgs.length; i++) {
        var img = allImgs[i];
        var imgSrc = img.src || img.getAttribute("src") || "";
        if (imgSrc && (imgSrc.indexOf("icon:") !== -1 || imgSrc.toLowerCase().indexOf("icon:") !== -1)) {
          console.error("[agent] 🚨 FINAL SAFETY: Found img with icon: prefix! Removing it. src was:", imgSrc);
          img.remove();
          // If we have the icon value, create Font Awesome icon instead
          if (normalizedIcon && normalizedIcon.toLowerCase().indexOf("icon:") !== -1) {
            var iconClass = normalizedIcon.replace(/^icon:/i, "").trim();
            var iconEl = document.createElement("i");
            iconEl.className = "fas " + iconClass;
            iconEl.style.fontSize = "24px";
            iconEl.style.color = iconFg;
            iconEl.style.display = "flex";
            iconEl.style.alignItems = "center";
            iconEl.style.justifyContent = "center";
            iconEl.style.width = "100%";
            iconEl.style.height = "100%";
            b.appendChild(iconEl);
            console.log("[agent] ✅ Replaced img with Font Awesome icon:", iconClass);
          } else {
            // Use default SVG
            b.innerHTML = `
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="white" stroke-width="2">
                <path d="M4 5h16a1 1 0 011 1v10a1 1 0 01-1 1H7l-4 4V6a1 1 0 011-1z"/>
                <line x1="8" y1="11" x2="16" y2="11" stroke="white" stroke-width="2" stroke-cap="round"/>
              </svg>
            `;
          }
        }
      }
    }, 100);
    
    return b;
  }

  function buildLauncherTeaserBridgeUrl(agentRenderURL, webId) {
    var url = new URL(agentRenderURL);
    url.pathname = url.pathname.replace(/embed\.html$/i, "launcher-teaser-bridge.html");
    if (webId) url.searchParams.set("webId", String(webId));
    try {
      url.searchParams.set("embed_parent", window.location.origin);
    } catch (e) { /* ignore */ }
    return url.toString();
  }

  function createLauncherTeaserBridge(agentRenderURL, webId) {
    var bridgeUrl = buildLauncherTeaserBridgeUrl(agentRenderURL, webId);
    var f = document.createElement("iframe");
    f.src = bridgeUrl;
    f.setAttribute("aria-hidden", "true");
    f.setAttribute("title", "Chatbot launcher settings");
    css(f, {
      position: "fixed",
      width: "1px",
      height: "1px",
      bottom: "0",
      right: "0",
      border: "0",
      opacity: "0",
      pointerEvents: "none",
      zIndex: "-1"
    });
    document.body.appendChild(f);
    return f;
  }

  function createPanel(agentRenderURL, position, webId) {
    var url = new URL(agentRenderURL);
    if (webId) url.searchParams.set("webId", String(webId));
    try {
      url.searchParams.set("embed_parent", window.location.origin);
    } catch (e) { /* ignore */ }

    var p = document.createElement("div");
    css(p, {
      position: "fixed", zIndex: "2147483000",
      width: "360px", height: "560px",
      maxWidth: "95vw", maxHeight: "80vh",
      bottom: "86px",
      right: position === "bottom-left" || position === "left" ? "" : "20px",
      left: position === "bottom-left" || position === "left" ? "20px" : "",
      borderRadius: "12px", overflow: "hidden",
      border: "1px solid rgba(0,0,0,.1)",
      boxShadow: "0 12px 28px rgba(0,0,0,.24)",
      background: "#fff", display: "none"
    });

    var f = document.createElement("iframe");
    f.src = url.toString();
    f.setAttribute("allow", "microphone *");
    f.setAttribute("title", "Chatbot");
    css(f, { width: "100%", height: "100%", border: "0" });

    p.appendChild(f);
    return { panel: p, iframe: f };
  }

  function openPanel(){
    if (panel) {
      panel.style.display = "block";
      isOpen = true;
      btn.setAttribute("aria-expanded", "true");
      hideLauncherTeaser(false);
    }
  }
  function closePanel(){
    if (panel) {
      panel.style.display = "none";
      isOpen = false;
      btn.setAttribute("aria-expanded", "false");
      showLauncherTeaser();
    }
  }

  window.AgentInitializer = {
    init: function (config) {
      if (root) return;
      var defaultPosition = (config.options && config.options.position) || "bottom-right";

      if (!config.webId) {
        console.error("[agent] Missing webId — add data-web-id to the loader script tag.");
        return;
      }
      currentWebId = config.webId;

      // Listen for launcher teaser from bridge iframe (loads immediately) or chat panel iframe.
      window.addEventListener("message", function (event) {
        if (!event.data || typeof event.data !== "object") return;
        if (event.data.type === "closeChatPanel") {
          closePanel();
          return;
        }
        if (event.data.type === "fttLauncherTeaser" && event.data.teaser) {
          if (event.data.webId && String(event.data.webId) !== String(currentWebId)) return;
          if (event.data.position) {
            currentLauncherPosition = event.data.position;
          }
          applyLauncherTeaser(event.data.teaser, currentLauncherPosition);
        }
      });

      // Bridge iframe is offscreen (not display:none) so browsers load it on customer sites.
      createLauncherTeaserBridge(config.agentRenderURL, config.webId);

      root = document.createElement("div");
      root.id = config.rootId || "YourAgent-root";
      ensureWidgetIsolationStyles(root.id);
      document.body.appendChild(root);

      // Load chat settings to get widget icon and position
      var API_BASE = config.apiBase || "http://localhost:5500";
      var widgetIcon = null;
      var position = defaultPosition;
      var iconColor = "#ffffff";

      function initWithSettings() {
        console.log("[agent] Creating chatbot button and panel...");
        if (!widgetIcon) {
          widgetIcon = defaultLauncherIcon(API_BASE);
        }
        console.log("[agent] 🔍 DEBUG: widgetIcon value before createButton:", JSON.stringify(widgetIcon), "Type:", typeof widgetIcon);
        console.log("[agent] 🔍 DEBUG: widgetIcon contains 'icon:'?", widgetIcon ? String(widgetIcon).toLowerCase().indexOf("icon:") !== -1 : "null/undefined");
        btn = createButton(config.theme, position, widgetIcon, iconColor, API_BASE);
        btn.addEventListener("click", function(){ isOpen ? closePanel() : openPanel(); });

        var result = createPanel(config.agentRenderURL, position, config.webId);
        panel = result.panel;
        iframe = result.iframe;

        window.addEventListener("keydown", function (e) { if (e.key === "Escape" && isOpen) closePanel(); });

        root.appendChild(btn);
        root.appendChild(panel);
        
        console.log("[agent] ✅ Chatbot widget initialized successfully!");
        console.log("[agent] Widget should be visible at bottom-right corner of the page");

        if (config.options && config.options.autoOpen) openPanel();

        function handleOutsideClick(e) {
          if (!isOpen) return;
          if (eventInsideTeaser(e)) return;
          if (panel && !panel.contains(e.target) && !btn.contains(e.target)) {
            closePanel();
          }
        }
        window.addEventListener("click", handleOutsideClick);
      }

      // Update widget icon/position/fullscreen when settings load (non-blocking update)
      function updateWidgetFromSettings(newIcon, newPosition, fullScreen, newIconColor) {
        if (!btn) return;
        
        if (newIconColor) {
          iconColor = newIconColor;
          applyIconColorToButton(btn, iconColor);
        }
        
        // Full-screen mode: panel covers entire viewport (ChatGPT-style)
        if (panel) {
          if (fullScreen) {
            panel.style.width = "100vw";
            panel.style.height = "100vh";
            panel.style.maxWidth = "none";
            panel.style.maxHeight = "none";
            panel.style.top = "0";
            panel.style.left = "0";
            panel.style.right = "0";
            panel.style.bottom = "0";
            panel.style.borderRadius = "0";
          } else {
            panel.style.width = "360px";
            panel.style.height = "560px";
            panel.style.maxWidth = "95vw";
            panel.style.maxHeight = "80vh";
            panel.style.top = "";
            panel.style.bottom = "86px";
            panel.style.left = (newPosition === "bottom-left" || newPosition === "left") ? "20px" : "";
            panel.style.right = (newPosition === "bottom-right" || !newPosition) ? "20px" : "";
            panel.style.borderRadius = "12px";
          }
        }
        
        // Update position if changed
        if (newPosition && newPosition !== position) {
          position = newPosition;
          currentLauncherPosition = newPosition;
          // Update button position
          btn.style.position = "fixed";
          if (position === "bottom-right") {
            btn.style.right = "24px";
            btn.style.left = "auto";
          } else {
            btn.style.left = "24px";
            btn.style.right = "auto";
          }
          // Update panel position
          if (panel) {
            if (position === "bottom-right") {
              panel.style.right = "24px";
              panel.style.left = "auto";
            } else {
              panel.style.left = "24px";
              panel.style.right = "auto";
            }
          }
          positionLauncherTeaser(position);
          console.log("[agent] ✅ Updated widget position to:", position);
        }
        
        // Update icon when settings arrive (launcher may have started with default SVG)
        if (newIcon) {
          widgetIcon = newIcon;
          btn.innerHTML = "";
          var parsedNew = parseWidgetIconValue(widgetIcon);
          var normalizedIcon = parsedNew.normalizedIcon;
          if (parsedNew.iconColour) iconColor = parsedNew.iconColour;
          var isIconFormat = normalizedIcon.toLowerCase().indexOf("icon:") !== -1;
          if (normalizedIcon && !isIconFormat) {
            normalizedIcon = resolveWidgetMediaUrl(normalizedIcon, API_BASE);
          }
          
          if (normalizedIcon && isIconFormat) {
            // Font Awesome icon
            var iconClass = normalizedIcon.replace(/^icon:/i, "").trim();
            var faLoaded = document.querySelector('link[href*="font-awesome"]') || document.querySelector('link[href*="fontawesome"]');
            if (faLoaded) {
              var i = document.createElement("i");
              i.className = "fas " + iconClass;
              i.style.fontSize = "24px";
              i.style.color = iconColor || "#ffffff";
              btn.appendChild(i);
            } else {
              // Fallback SVG if Font Awesome not loaded
              btn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="white" stroke-width="2"><path d="M4 5h16a1 1 0 011 1v10a1 1 0 01-1 1H7l-4 4V6a1 1 0 011-1z"/><line x1="8" y1="11" x2="16" y2="11" stroke="white" stroke-width="2" stroke-cap="round"/></svg>';
            }
          } else if (normalizedIcon && !isIconFormat) {
            // Image URL
            if (normalizedIcon.toLowerCase().indexOf("icon:") === -1 && 
                (normalizedIcon.startsWith("http://") || normalizedIcon.startsWith("https://") || normalizedIcon.startsWith("data:") || normalizedIcon.startsWith("/"))) {
              var img = document.createElement("img");
              img.src = normalizedIcon;
              img.alt = "Chat";
              applyLauncherImageStyles(btn, img);
              img.onerror = function() {
                btn.style.background = "#2563eb";
                btn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="white" stroke-width="2"><path d="M4 5h16a1 1 0 011 1v10a1 1 0 01-1 1H7l-4 4V6a1 1 0 011-1z"/><line x1="8" y1="11" x2="16" y2="11" stroke="white" stroke-width="2" stroke-cap="round"/></svg>';
              };
              btn.appendChild(img);
            } else {
              btn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="white" stroke-width="2"><path d="M4 5h16a1 1 0 011 1v10a1 1 0 01-1 1H7l-4 4V6a1 1 0 011-1z"/><line x1="8" y1="11" x2="16" y2="11" stroke="white" stroke-width="2" stroke-cap="round"/></svg>';
            }
          } else {
            // No valid icon - use default SVG
            btn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="white" stroke-width="2"><path d="M4 5h16a1 1 0 011 1v10a1 1 0 01-1 1H7l-4 4V6a1 1 0 011-1z"/><line x1="8" y1="11" x2="16" y2="11" stroke="white" stroke-width="2" stroke-cap="round"/></svg>';
          }
          console.log("[agent] ✅ Updated widget icon");
        }
      }

      // Initialize widget IMMEDIATELY (don't wait for settings - non-blocking)
      console.log("[agent] Initializing chatbot widget immediately with defaults...");
      initWithSettings();

      // Load settings in background and update widget when ready (non-blocking)
      var settingsUrl = API_BASE.replace(/\/+$/, '') + "/get_chat_settings?web_id=" + encodeURIComponent(config.webId)
        + "&embed_parent=" + encodeURIComponent(window.location.origin);
      console.log("[agent] Loading chat settings in background from:", settingsUrl);
      
      fetch(settingsUrl)
        .then(function(res) {
          console.log("[agent] Settings API response status:", res.status, res.statusText);
          if (!res.ok) {
            throw new Error("Settings API returned " + res.status + ": " + res.statusText);
          }
          return res.json();
        })
        .then(function(result) {
          console.log("[agent] Settings API response:", result);
          var newIcon = null;
          var newPosition = position;
          
          var isFullScreen = false;
          if (result.isSuccess && result.data) {
            var data = result.data;
            isFullScreen = data.nIsFullScreen === 1 || data.nIsFullScreen === "1" || data.isFullScreen === true;
            var rawWidget = data.STG_FLOAT_WIDGET ? String(data.STG_FLOAT_WIDGET).trim() : "";
            var rawChat = data.STG_CHAT_IMAGE ? String(data.STG_CHAT_IMAGE).trim() : "";
            var rawLauncher = rawWidget || rawChat;
            if (rawLauncher) {
              newIcon = normalizeLauncherIcon(rawLauncher, API_BASE);
              console.log(
                "[agent] Launcher icon from",
                rawWidget ? "STG_FLOAT_WIDGET" : "STG_CHAT_IMAGE",
                JSON.stringify(newIcon)
              );
            } else {
              newIcon = defaultLauncherIcon(API_BASE);
            }
            
            if (data.STG_POSITION !== undefined) {
              newPosition = data.STG_POSITION ? "bottom-right" : "bottom-left";
              console.log("[agent] Widget position from settings:", newPosition);
            }
          }
          
          var newIconColor = resolveIconColor(result.isSuccess && result.data ? result.data : null);
          console.log("[agent] Widget icon color from settings:", newIconColor);
          
          // Update widget with loaded settings (non-blocking)
          updateWidgetFromSettings(newIcon, newPosition, isFullScreen, newIconColor);

          if (result.isSuccess && result.data) {
            var teaser = parseLauncherTeaser(result.data);
            console.log("[agent] Launcher teaser from settings:", teaser);
            currentLauncherPosition = newPosition;
            applyLauncherTeaser(teaser, newPosition);
          }
        })
        .catch(function(err) {
          console.warn("[agent] Could not load chat settings, using defaults:", err);
          console.warn("[agent] This is OK - chatbot will still work with default settings");
          // Widget already initialized with defaults, no action needed
        });
    }
  };
})();

