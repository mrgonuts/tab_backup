chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "getTabs") {
    chrome.tabs.query({}, (tabs) => {
      const tabList = tabs.map(tab => ({
        url: tab.url,
        title: tab.title,
        favicon: tab.favIconUrl
      })).filter(t => t.url && !t.url.startsWith("chrome://"));
      sendResponse({ tabs: tabList });
    });
    return true;
  }

  if (request.action === "saveSession") {
    chrome.storage.local.set({ savedSession: request.tabs, savedAt: Date.now() }, () => {
      sendResponse({ success: true });
    });
    return true;
  }

  if (request.action === "getSavedSession") {
    chrome.storage.local.get(["savedSession", "savedAt"], (result) => {
      sendResponse({ 
        tabs: result.savedSession || [], 
        savedAt: result.savedAt 
      });
    });
    return true;
  }

  if (request.action === "restoreTabs") {
    request.tabs.forEach(tab => {
      chrome.tabs.create({ url: tab.url, active: false });
    });
    sendResponse({ success: true });
    return true;
  }

  if (request.action === "clearSession") {
    chrome.storage.local.remove(["savedSession", "savedAt"], () => {
      sendResponse({ success: true });
    });
    return true;
  }
});