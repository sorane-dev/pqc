// SPDX-License-Identifier: MIT OR Apache-2.0

if (navigator.clipboard?.writeText) {
  for (const block of document.querySelectorAll(".article-body :is(.prompt-preview, .command-block)")) {
    const code = block.querySelector("pre code");
    if (!code) continue;

    const command = block.classList.contains("command-block");
    const caption = block.querySelector("figcaption")?.textContent ?? "";
    const template = !command && /雛形|テンプレート/.test(caption);
    const controls = document.createElement("div");
    controls.className = "block-copy-controls";
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = command ? "コマンドをコピー" : template ? "雛形をコピー" : "プロンプトをコピー";
    const status = document.createElement("span");
    status.setAttribute("role", "status");
    controls.append(button, status);
    const target = command ? (block.querySelector("figcaption") ?? block) : block;
    target.append(controls);

    button.addEventListener("click", async () => {
      status.textContent = "";
      try {
        await navigator.clipboard.writeText(code.textContent);
        status.textContent = "コピーしました";
      } catch {
        status.textContent = "本文を選択してコピーしてください";
      }
    });
  }
}
