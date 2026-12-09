// Lightweight copy button for fenced code blocks (skips Mermaid diagrams).

/** Attach a copy button to each `<pre><code>` block inside `.content`. */
export function initCodeCopy(): void {
  const blocks = document.querySelectorAll<HTMLPreElement>('.content pre');
  for (const pre of blocks) {
    if (pre.classList.contains('mermaid') || pre.querySelector('.code-copy-btn')) continue;
    const code = pre.querySelector('code');
    if (!code) continue;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'code-copy-btn';
    btn.textContent = 'Copy';
    btn.setAttribute('aria-label', 'Copy code');

    let timer: number | undefined;
    btn.addEventListener('click', async () => {
      const text = code.textContent ?? '';
      try {
        await navigator.clipboard?.writeText(text);
        btn.textContent = 'Copied';
        btn.dataset.copied = 'true';
      } catch {
        btn.textContent = 'Failed';
      }
      if (timer !== undefined) window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        btn.textContent = 'Copy';
        delete btn.dataset.copied;
      }, 1600);
    });

    pre.appendChild(btn);
  }
}
