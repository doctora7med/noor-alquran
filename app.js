(function () {
  "use strict";

  var cfg = window.NOOR_CONFIG || {};
  var THEME_KEY = "noor_theme";
  var AMEEN_KEY = "noor_ameen_count";

  var htmlEl = document.documentElement;
  var metaTheme = document.getElementById("metaThemeColor");
  var themeToggleBtn = document.getElementById("themeToggleBtn");
  var themeIconSun = document.getElementById("themeIconSun");
  var themeIconMoon = document.getElementById("themeIconMoon");

  var downloadBox = document.getElementById("downloadBox");
  var iosNotice = document.getElementById("iosNotice");
  var primaryDownloadBtn = document.getElementById("primaryDownloadBtn");
  var primaryDownloadLabel = document.getElementById("primaryDownloadLabel");
  var shareRewardBtn = document.getElementById("shareRewardBtn");
  var shareRewardLabel = document.getElementById("shareRewardLabel");
  var shareWhatsappLink = document.getElementById("shareWhatsappLink");
  var shareTelegramLink = document.getElementById("shareTelegramLink");
  var copySiteLinkBtn = document.getElementById("copySiteLinkBtn");

  var metaVersion = document.getElementById("metaVersion");
  var metaSize = document.getElementById("metaSize");
  var stepSizeText = document.getElementById("stepSizeText");
  var techVersion = document.getElementById("techVersion");
  var techSha256 = document.getElementById("techSha256");
  var copyShaBtn = document.getElementById("copyShaBtn");
  var devNameText = document.getElementById("devNameText");
  var devTelegramBtn = document.getElementById("devTelegramBtn");

  var duaTabs = document.querySelectorAll(".dua-tab");
  var duaTextEl = document.getElementById("duaText");
  var duaSourceEl = document.getElementById("duaSource");
  var duaPagerLabel = document.getElementById("duaPagerLabel");
  var prevDuaBtn = document.getElementById("prevDuaBtn");
  var nextDuaBtn = document.getElementById("nextDuaBtn");
  var ameenBtn = document.getElementById("ameenBtn");
  var ameenCountBadge = document.getElementById("ameenCountBadge");
  var copyDuaBtn = document.getElementById("copyDuaBtn");
  var toastBanner = document.getElementById("toastBanner");

  var toastTimer = null;
  var activeRecipient = "together";
  var activeDuaIndex = 0;

  function showToast(message) {
    if (!toastBanner) return;
    toastBanner.textContent = message;
    toastBanner.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastBanner.hidden = true;
    }, 2400);
  }

  function copyText(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showToast(successMsg);
      }).catch(function () {
        fallbackCopy(text, successMsg);
      });
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    var area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    try {
      document.execCommand("copy");
      showToast(successMsg);
    } catch (e) {
      showToast("تعذّر النسخ تلقائياً");
    }
    document.body.removeChild(area);
  }

  /* 1. Theme Switcher */
  function syncThemeIcons(theme) {
    var isDark = theme !== "light";
    if (themeIconSun) themeIconSun.hidden = !isDark;
    if (themeIconMoon) themeIconMoon.hidden = isDark;
    if (metaTheme) metaTheme.setAttribute("content", isDark ? "#0B1412" : "#F3F6F3");
  }

  function initTheme() {
    var current = htmlEl.getAttribute("data-theme") || "dark";
    syncThemeIcons(current);
    if (themeToggleBtn) {
      themeToggleBtn.addEventListener("click", function () {
        var next = (htmlEl.getAttribute("data-theme") === "light") ? "dark" : "light";
        htmlEl.setAttribute("data-theme", next);
        syncThemeIcons(next);
        try {
          localStorage.setItem(THEME_KEY, next);
        } catch (e) {}
      });
    }
  }

  /* 2. Smart Device Detection & Config Binding */
  function isIosDevice() {
    var ua = navigator.userAgent || "";
    var isClassicIos = /iPhone|iPad|iPod/i.test(ua);
    var isIpadOs = navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
    return isClassicIos || isIpadOs;
  }

  function getShareUrl() {
    if (cfg.siteUrl && String(cfg.siteUrl).trim().length > 0) {
      return String(cfg.siteUrl).trim();
    }
    return window.location.href.split("#")[0];
  }

  function getShareMessage() {
    var url = getShareUrl();
    return (
      "تطبيق «نور القرآن» للأندرويد — مصحف المدينة الكامل (604 صفحة أوفلاين 100%)، تلاوات خاشعة، أذكار، مواقيت الصلاة والقبلة.\n\n" +
      "صدقة جارية على روح الأستاذ محمد عبد اللطيف حسونة والأستاذة مرفت عبد الفتاح رحمهما الله — نسألكم الدعاء لهما.\n\n" +
      "التحميل المباشر:\n" + url
    );
  }

  function initDownloadAndShare() {
    var version = cfg.version || "1.2.0";
    var versionCode = cfg.versionCode || 3652;
    var sizeLabel = cfg.apkSizeLabel || "84 ميجا";
    var downloadUrl = cfg.apkDownloadUrl || "#";
    var sha256 = cfg.sha256Fingerprint || "";

    if (metaVersion) metaVersion.textContent = version;
    if (metaSize) metaSize.textContent = sizeLabel;
    if (stepSizeText) stepSizeText.textContent = sizeLabel;
    if (techVersion) techVersion.textContent = version + " (" + versionCode + ")";
    if (techSha256 && sha256) techSha256.textContent = sha256;
    if (devNameText && cfg.developerName) devNameText.textContent = cfg.developerName;
    if (devTelegramBtn && cfg.developerTelegramUrl) devTelegramBtn.href = cfg.developerTelegramUrl;

    if (primaryDownloadBtn) {
      primaryDownloadBtn.href = downloadUrl;
    }

    if (isIosDevice()) {
      if (downloadBox) downloadBox.classList.add("is-ios");
      if (iosNotice) iosNotice.hidden = false;
      if (primaryDownloadLabel) {
        primaryDownloadLabel.textContent = "تحميل ملف APK (لأجهزة أندرويد فقط)";
      }
      if (shareRewardLabel) {
        shareRewardLabel.textContent = "شارك الرابط لأحبابك على أندرويد";
      }
    }

    var encodedMsg = encodeURIComponent(getShareMessage());
    var encodedUrl = encodeURIComponent(getShareUrl());
    if (shareWhatsappLink) {
      shareWhatsappLink.href = "https://wa.me/?text=" + encodedMsg;
    }
    if (shareTelegramLink) {
      shareTelegramLink.href =
        "https://t.me/share/url?url=" + encodedUrl +
        "&text=" + encodeURIComponent("تطبيق نور القرآن — صدقة جارية على روح الأستاذ محمد عبد اللطيف حسونة والأستاذة مرفت عبد الفتاح رحمهما الله");
    }

    if (shareRewardBtn) {
      shareRewardBtn.addEventListener("click", function () {
        var msg = getShareMessage();
        var url = getShareUrl();
        if (navigator.share) {
          navigator.share({
            title: "نور القرآن — صدقة جارية",
            text: msg,
            url: url
          }).catch(function () {});
        } else {
          copyText(msg, "تم نسخ رسالة المشاركة والرابط");
        }
      });
    }

    if (copySiteLinkBtn) {
      copySiteLinkBtn.addEventListener("click", function () {
        copyText(getShareUrl(), "تم نسخ رابط الموقع");
      });
    }

    if (copyShaBtn && techSha256) {
      copyShaBtn.addEventListener("click", function () {
        copyText(techSha256.textContent, "تم نسخ بصمة الشهادة الرسمية");
      });
    }
  }

  /* 3. Interactive Sadaqah Duas & Local Ameen Counter */
  function getDuaList(recipient) {
    var map = (cfg && cfg.duas) || {};
    var list = map[recipient];
    if (Array.isArray(list) && list.length > 0) return list;
    return [{
      text: "اللهم اغفر للأستاذ محمد عبد اللطيف حسونة والأستاذة مرفت عبد الفتاح وارحمهما رحمةً واسعة.",
      source: "دعاء مأثور"
    }];
  }

  function renderDua() {
    var list = getDuaList(activeRecipient);
    if (activeDuaIndex >= list.length) activeDuaIndex = 0;
    if (activeDuaIndex < 0) activeDuaIndex = list.length - 1;
    var item = list[activeDuaIndex];
    if (duaTextEl) duaTextEl.textContent = item.text;
    if (duaSourceEl) duaSourceEl.textContent = item.source;
    if (duaPagerLabel) duaPagerLabel.textContent = (activeDuaIndex + 1) + " / " + list.length;
  }

  function loadAmeenCount() {
    try {
      var val = parseInt(localStorage.getItem(AMEEN_KEY) || "0", 10);
      return isNaN(val) || val < 0 ? 0 : val;
    } catch (e) {
      return 0;
    }
  }

  function initDuaSection() {
    var ameenCount = loadAmeenCount();
    if (ameenCountBadge) ameenCountBadge.textContent = String(ameenCount);

    duaTabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        var nextRecipient = tab.getAttribute("data-recipient") || "together";
        activeRecipient = nextRecipient;
        activeDuaIndex = 0;
        duaTabs.forEach(function (t) {
          var isSelected = t === tab;
          t.classList.toggle("active", isSelected);
          t.setAttribute("aria-selected", isSelected ? "true" : "false");
        });
        renderDua();
      });
    });

    if (prevDuaBtn) {
      prevDuaBtn.addEventListener("click", function () {
        var list = getDuaList(activeRecipient);
        activeDuaIndex = (activeDuaIndex - 1 + list.length) % list.length;
        renderDua();
      });
    }

    if (nextDuaBtn) {
      nextDuaBtn.addEventListener("click", function () {
        var list = getDuaList(activeRecipient);
        activeDuaIndex = (activeDuaIndex + 1) % list.length;
        renderDua();
      });
    }

    if (ameenBtn) {
      ameenBtn.addEventListener("click", function () {
        ameenCount += 1;
        if (ameenCountBadge) ameenCountBadge.textContent = String(ameenCount);
        try {
          localStorage.setItem(AMEEN_KEY, String(ameenCount));
        } catch (e) {}
        ameenBtn.classList.remove("pulse");
        void ameenBtn.offsetWidth;
        ameenBtn.classList.add("pulse");
        setTimeout(function () {
          ameenBtn.classList.remove("pulse");
        }, 280);
        showToast("تقبّل الله دعاءكم — آمين");
      });
    }

    if (copyDuaBtn) {
      copyDuaBtn.addEventListener("click", function () {
        var list = getDuaList(activeRecipient);
        var current = list[activeDuaIndex];
        if (current) {
          copyText(current.text + "\n\n— صدقة جارية | تطبيق نور القرآن", "تم نسخ الدعاء");
        }
      });
    }

    renderDua();
  }

  initTheme();
  initDownloadAndShare();
  initDuaSection();
})();
