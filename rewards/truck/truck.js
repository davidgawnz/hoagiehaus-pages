// Platform-specific sticker-page controls. Nothing here runs a deep link or
// store redirect on page load; every handoff is a user tap on a real link.
(function () {
  var PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.hoagiehaus.app";
  var ANDROID_INTENT_URL =
    "intent://rewards/claim#Intent;scheme=hoagiehaus;package=com.hoagiehaus.app;S.browser_fallback_url=" +
    encodeURIComponent(PLAY_STORE_URL) +
    ";end";
  var IOS_FALLBACK_MS = 1500;

  var ua = navigator.userAgent || "";
  var isIOS =
    /iPhone|iPad|iPod/i.test(ua) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  var isAndroid = /Android/i.test(ua);
  var isAndroidChrome = isAndroid && /Chrome\/\d+/i.test(ua);

  var appStoreLink = document.getElementById("download-app-store");
  var playStoreLink = document.getElementById("download-google-play");
  var openAppLink = document.getElementById("open-in-app");
  var iosFallback = document.getElementById("ios-store-fallback");

  function setPrimary(link, primary) {
    if (!link) return;
    if (primary) {
      link.classList.add("primary");
      link.classList.remove("store");
    } else {
      link.classList.add("store");
      link.classList.remove("primary");
    }
  }

  if (isIOS) {
    if (playStoreLink) playStoreLink.hidden = true;
    setPrimary(appStoreLink, true);
  } else if (isAndroid) {
    if (appStoreLink) appStoreLink.hidden = true;
    setPrimary(playStoreLink, true);
    if (isAndroidChrome && openAppLink) {
      openAppLink.setAttribute("href", ANDROID_INTENT_URL);
    }
  } else {
    setPrimary(appStoreLink, true);
    setPrimary(playStoreLink, true);
  }

  function showIosStoreFallback() {
    if (iosFallback) {
      iosFallback.hidden = false;
    }
    if (appStoreLink) {
      appStoreLink.hidden = false;
      appStoreLink.classList.add("highlight");
      if (typeof appStoreLink.scrollIntoView === "function") {
        appStoreLink.scrollIntoView({ block: "nearest" });
      }
    }
  }

  if (isIOS && openAppLink) {
    openAppLink.addEventListener("click", function () {
      var timer = window.setTimeout(function () {
        document.removeEventListener("visibilitychange", onVisibility);
        window.removeEventListener("pagehide", onPageHide);
        if (document.hidden) return;
        showIosStoreFallback();
      }, IOS_FALLBACK_MS);

      function cancelTimer() {
        window.clearTimeout(timer);
        document.removeEventListener("visibilitychange", onVisibility);
        window.removeEventListener("pagehide", onPageHide);
      }

      function onVisibility() {
        if (document.hidden) cancelTimer();
      }

      function onPageHide() {
        cancelTimer();
      }

      document.addEventListener("visibilitychange", onVisibility);
      window.addEventListener("pagehide", onPageHide);
    });
  }
})();
