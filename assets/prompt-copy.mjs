if (navigator.clipboard?.writeText) {
  for (const prompt of document.querySelectorAll(".article-body .prompt-preview")) {
    const code = prompt.querySelector("pre code");
    if (!code) continue;

    const controls = document.createElement("div");
    controls.className = "prompt-controls";
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = "プロンプトをコピー";
    const status = document.createElement("span");
    status.setAttribute("role", "status");
    controls.append(button, status);
    prompt.append(controls);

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
