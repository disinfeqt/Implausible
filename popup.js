const statusElement = document.querySelector("#status");

function showStatus(message, className) {
  statusElement.textContent = message;
  statusElement.className = `status ${className}`;
}

async function checkCurrentPage() {
  try {
    const [tab] = await chrome.tabs.query({
      active: true,
      currentWindow: true
    });

    if (!tab?.id) {
      showStatus("Unavailable on this page", "unavailable");
      return;
    }

    const response = await chrome.tabs.sendMessage(tab.id, {
      type: "plausible-ignore:get-status"
    });

    if (response?.active) {
      showStatus("Active on this site", "active");
      return;
    }
  } catch {
    // Chrome blocks content scripts on internal and other restricted pages.
  }

  showStatus("Reload this page to activate", "unavailable");
}

checkCurrentPage();
