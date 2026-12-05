export function initPlainTextCopy() {
  document.addEventListener("copy", (event) => {
    const selection = window.getSelection();

    if (!selection || selection.isCollapsed || !event.clipboardData) {
      return;
    }

    event.preventDefault();
    event.clipboardData.setData("text/plain", selection.toString());
  });
}
