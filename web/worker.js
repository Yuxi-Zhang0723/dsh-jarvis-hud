// The toolbar action is the only injection path. No persistent host grants, timers or remote resources.
chrome.action.onClicked.addListener(async ({ id: tabId, url }) => {
  if (tabId === undefined) return
  try {
    if (!url || !/^https?:\/\//.test(url)) throw Error()
    await chrome.scripting.executeScript({
      target: { tabId },
      files: ['overlay.js'],
      world: 'ISOLATED',
    })
    await chrome.action.setBadgeText({ tabId, text: '' })
  } catch {
    // Protected pages reject injection. Do not log the URL or its error.
    await chrome.action.setBadgeText({ tabId, text: '!' }).catch(() => {})
  }
})
