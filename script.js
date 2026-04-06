// TextGame AI - Improved Alpha Engine with Single Context

let appState = {
  selectedTag: null,   // Only ONE tag allowed now
  lastMessage: "",
  currentReply: ""
};

const contextOptions = [
  "Shit Test", "Low Effort Reply", "Photo Mention", "Dead Convo",
  "Travel Mention", "Escalation Needed", "Flirty Vibe", "High Interest",
  "Icebreaker / First Message"
];

const userInput = document.getElementById('user-input');
const contextTagsContainer = document.getElementById('context-tags');
const generateBtn = document.getElementById('generate-btn');
const loadingEl = document.getElementById('loading');
const repliesContainer = document.getElementById('replies-container');
const toast = document.getElementById('toast');
const toastText = document.getElementById('toast-text');

const successSound = new Audio("https://assets.mixkit.co/sfx/preview/296/296-preview.mp3");
successSound.volume = 0.3;

function init() {
  renderContextTags();
  setupGenerateButton();
}

function renderContextTags() {
  contextTagsContainer.innerHTML = '';
  contextOptions.forEach(tag => {
    const btn = document.createElement('button');
    btn.className = `context-tag px-6 py-3 text-sm rounded-3xl border border-[#27272A] hover:border-[#FF3B5C]`;
    btn.textContent = tag;
    btn.addEventListener('click', () => selectSingleTag(tag, btn));
    contextTagsContainer.appendChild(btn);
  });
}

function selectSingleTag(tag, element) {
  // Deselect all others
  document.querySelectorAll('.context-tag').forEach(btn => btn.classList.remove('active'));
  // Select this one
  element.classList.add('active');
  appState.selectedTag = tag;
}

function setupGenerateButton() {
  generateBtn.addEventListener('click', async () => {
    const message = userInput.value.trim();
    if (!message) {
      showToast("Paste her message first", true);
      return;
    }

    appState.lastMessage = message;

    generateBtn.disabled = true;
    loadingEl.classList.remove('hidden');
    repliesContainer.classList.add('hidden');

    try {
      const reply = await generateAlphaReply(message);
      appState.currentReply = reply;
      renderReply(reply);
      successSound.currentTime = 0;
      successSound.play().catch(() => {});
    } catch (e) {
      showToast("Try again", true);
    } finally {
      generateBtn.disabled = false;
      loadingEl.classList.add('hidden');
    }
  });
}

// Fine-tuned Alpha Reply Engine
async function generateAlphaReply(message) {
  await new Promise(r => setTimeout(r, 1100));

  const lower = message.toLowerCase();
  const isLowEffort = lower.length < 20 && ["hi","hey","hello","sup","yo","wyd","hbu"].some(w => lower.includes(w));
  const isQuestion = lower.includes("?");

  const tag = appState.selectedTag || "";

  if (tag === "Low Effort Reply" || isLowEffort) {
    return "You always this short or just testing me? Step it up 😏";
  }
  if (tag === "Shit Test") {
    return "Cute. You always test guys this early or am I special?";
  }
  if (tag === "Photo Mention") {
    return "Nice pic. You always send guys photos this early or am I the lucky one?";
  }
  if (tag === "Icebreaker / First Message" || tag === "Flirty Vibe") {
    return "Straight to the point. I like it. What's the wildest thing you've done lately?";
  }
  if (tag === "Dead Convo") {
    return "Conversation was dead. Good thing I'm here to revive it 🔥 What's actually on your mind?";
  }
  if (tag === "Escalation Needed") {
    return "You're getting bold. I like that. When are you free this week?";
  }
  if (tag === "High Interest") {
    return "Someone's interested 😉 My turn — what's the most trouble you've gotten into this week?";
  }
  if (tag === "Travel Mention") {
    return "Travel stories already? Careful, I might steal your best one.";
  }

  // Default strong Alpha - adapts to her message
  if (isQuestion) {
    return "Haha, straight to the point. I like it. But you're gonna have to earn the full story. What's the most trouble you've gotten into this week?";
  }
  return "Not bad. But you're gonna have to do better than that if you want my attention 😏";
}

function renderReply(reply) {
  repliesContainer.innerHTML = `
    <div class="message-bubble">
      <p class="text-base leading-relaxed">${reply}</p>
      <div class="flex gap-4 mt-6">
        <button onclick="copyReply()" class="flex-1 py-4 border border-[#27272A] hover:border-white rounded-2xl text-sm font-medium flex items-center justify-center gap-2">
          <i class="fas fa-copy"></i> Copy
        </button>
        <button onclick="regenerateReply()" class="flex-1 py-4 border border-[#27272A] hover:border-white rounded-2xl text-sm font-medium flex items-center justify-center gap-2">
          <i class="fas fa-redo"></i> Regenerate
        </button>
      </div>
    </div>
  `;
  repliesContainer.classList.remove('hidden');
}

function copyReply() {
  navigator.clipboard.writeText(appState.currentReply).then(() => showToast("Copied!"));
}

function regenerateReply() {
  if (!appState.lastMessage) return;
  loadingEl.classList.remove('hidden');
  repliesContainer.classList.add('hidden');

  setTimeout(async () => {
    const reply = await generateAlphaReply(appState.lastMessage);
    appState.currentReply = reply;
    renderReply(reply);
    loadingEl.classList.add('hidden');
  }, 800);
}

function showToast(message, isError = false) {
  toastText.textContent = message;
  toast.style.backgroundColor = isError ? '#991B1B' : '#27272A';
  toast.classList.remove('hidden');
  setTimeout(() => toast.classList.add('hidden'), 2800);
}

init();