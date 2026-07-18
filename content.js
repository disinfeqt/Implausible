const PLAUSIBLE_IGNORE_KEY = "plausible_ignore";

function enablePlausibleIgnore() {
  try {
    localStorage.setItem(PLAUSIBLE_IGNORE_KEY, "true");
    return localStorage.getItem(PLAUSIBLE_IGNORE_KEY) === "true";
  } catch {
    // Storage can be unavailable on sandboxed or storage-restricted pages.
    return false;
  }
}

enablePlausibleIgnore();

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message?.type === "plausible-ignore:get-status") {
    sendResponse({ active: enablePlausibleIgnore() });
  }
});
