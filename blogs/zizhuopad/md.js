async function renderMarkdown(filePath) {
  const container = document.getElementById('markdown-content');
  if (!container) return;

  try {
    // 'no-store' prevents the browser from caching old versions when you edit the .md file
    const response = await fetch(filePath, { cache: 'no-store' });
    if (!response.ok) throw new Error(`HTTP ${response.status} - Could not load ${filePath}`);

    const markdownText = await response.text();
    container.innerHTML = DOMPurify.sanitize(marked.parse(markdownText));
  } catch (error) {
    container.innerHTML = `<p style="color: red;">Error: ${error.message}</p>`;
    console.error(error);
  }
}

document.addEventListener('DOMContentLoaded', () => {
    renderMarkdown('/blogs/zizhuopad/zizhuopad.md');
});
