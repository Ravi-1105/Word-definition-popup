chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "defineWord",
    title: "Define: '%s'",
    contexts: ["selection"]
  });
});

chrome.contextMenus.onClicked.addListener(async (info, tab) => {
  if (info.menuItemId === "defineWord" && info.selectionText) {
    const word = info.selectionText.trim();

    // Fetch definition from a free dictionary API
    const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);
    const data = await response.json();

    let meaning = "Definition not found.";
    if (Array.isArray(data) && data[0]?.meanings?.[0]?.definitions?.[0]?.definition) {
      meaning = data[0].meanings[0].definitions[0].definition;
    }

    // Inject code to show alert with the definition
    chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: (word, meaning) => alert(`${word}: ${meaning}`),
      args: [word, meaning]
    });
  }
});
