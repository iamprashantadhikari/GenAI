const form = document.querySelector("#promptForm");
const input = document.querySelector("#promptInput");
const submitButton = document.querySelector("#submitButton");
const conversation = document.querySelector("#conversation");
const statusPill = document.querySelector("#statusPill");
const suggestionButtons = document.querySelectorAll("[data-prompt]");

function setLoading(isLoading) {
  submitButton.disabled = isLoading;
  submitButton.textContent = isLoading ? "Thinking..." : "Ask Gemini";
  statusPill.textContent = isLoading ? "Thinking" : "Ready";
  statusPill.classList.toggle("loading", isLoading);
}

function removeEmptyState() {
  const emptyState = conversation.querySelector(".empty-state");
  if (emptyState) {
    emptyState.remove();
  }
}

function addMessage(role, text, isError = false) {
  removeEmptyState();

  const message = document.createElement("article");
  message.className = `message ${role === "user" ? "user-message" : "ai-message"}`;

  if (isError) {
    message.classList.add("error");
  }

  const avatar = document.createElement("span");
  avatar.className = "avatar";
  avatar.textContent = role === "user" ? "You" : "AI";

  const body = document.createElement("div");
  body.className = "message-body";
  body.textContent = text;

  message.append(avatar, body);
  conversation.appendChild(message);
  conversation.scrollTop = conversation.scrollHeight;
}

async function askGemini(prompt) {
  setLoading(true);

  try {
    const response = await fetch("/test/test-ai", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ content: prompt }),
    });

    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(data.message || "Something went wrong.");
    }

    addMessage("ai", data.result);
  } catch (error) {
    addMessage("ai", error.message, true);
  } finally {
    setLoading(false);
    input.focus();
  }
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const prompt = input.value.trim();

  if (!prompt) {
    input.focus();
    return;
  }

  addMessage("user", prompt);
  input.value = "";
  await askGemini(prompt);
});

input.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    form.requestSubmit();
  }
});

suggestionButtons.forEach((button) => {
  button.addEventListener("click", () => {
    input.value = button.dataset.prompt;
    input.focus();
  });
});
