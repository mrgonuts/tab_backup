document.addEventListener("DOMContentLoaded", () => {
  const currentCount = document.getElementById("currentCount");
  const savedInfo = document.getElementById("savedInfo");
  const savedList = document.getElementById("savedList");
  const saveBtn = document.getElementById("saveBtn");
  const restoreBtn = document.getElementById("restoreBtn");
  const clearBtn = document.getElementById("clearBtn");

  function loadCurrentTabs() {
    chrome.runtime.sendMessage({ action: "getTabs" }, (response) => {
      if (response && response.tabs) {
        currentCount.textContent = `Current: ${response.tabs.length} open tabs`;
      }
    });
  }

  function loadSavedSession() {
    chrome.runtime.sendMessage({ action: "getSavedSession" }, (response) => {
      if (response.tabs && response.tabs.length > 0) {
        const date = new Date(response.savedAt).toLocaleString();
        savedInfo.textContent = `Saved: ${response.tabs.length} tabs on ${date}`;
        savedList.innerHTML = response.tabs.map(t => 
          `<div class="tab-item" title="${t.url}">${t.title || t.url}</div>`
        ).join("");
        restoreBtn.style.display = "block";
        clearBtn.style.display = "block";
      } else {
        savedInfo.textContent = "No saved session";
        savedList.innerHTML = '<div class="empty">No saved tabs</div>';
        restoreBtn.style.display = "none";
        clearBtn.style.display = "none";
      }
    });
  }

  saveBtn.addEventListener("click", () => {
    chrome.runtime.sendMessage({ action: "getTabs" }, (response) => {
      if (response && response.tabs.length > 0) {
        chrome.runtime.sendMessage({ action: "saveSession", tabs: response.tabs }, () => {
          loadSavedSession();
          saveBtn.textContent = "Saved! ✓";
          setTimeout(() => saveBtn.textContent = "Save All Tabs", 1500);
        });
      }
    });
  });

  restoreBtn.addEventListener("click", () => {
    chrome.runtime.sendMessage({ action: "getSavedSession" }, (response) => {
      if (response.tabs && response.tabs.length > 0) {
        chrome.runtime.sendMessage({ action: "restoreTabs", tabs: response.tabs });
      }
    });
  });

  clearBtn.addEventListener("click", () => {
    chrome.runtime.sendMessage({ action: "clearSession" }, () => {
      loadSavedSession();
    });
  });

  loadCurrentTabs();
  loadSavedSession();
});