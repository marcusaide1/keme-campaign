const NEWS_ARTICLES = {
  sema: {
    meta: 'CLEAN ENERGY & JOBS — DELTA STATE — PATANI',
    title: 'Building a Clean-Energy & Local Enterprise Hub in Delta State — Patani',
    aiPrompt: 'Tell me more about Hon. Apara Keme’s clean energy and job creation plan for Delta State — Patani.',
    paragraphs: [
      'Hon. Apara Keme is championing practical clean-energy initiatives and local enterprise investments designed to unlock reliable power and skilled employment across Delta State — Patani.',
      'By pairing solar micro-grids and renewable energy adoption with vocational training for young people, local workshops, markets, and small businesses in Delta State — Patani can operate more reliably and profitably.',
      'This economic vision prioritizes locally rooted growth—supporting artisans, farmers, fisheries, and entrepreneurs throughout every ward of Delta State — Patani.'
    ]
  },
  healthcare: {
    meta: 'HEALTHCARE & FAMILIES — DELTA STATE — PATANI',
    title: 'Lowering Medicine Costs & Expanding Family Care in Delta State — Patani',
    aiPrompt: 'What is Hon. Apara Keme doing to lower healthcare costs and expand family care in Delta State — Patani?',
    paragraphs: [
      'Accessible, affordable healthcare for every household is a cornerstone of Hon. Apara Keme’s platform for Delta State — Patani.',
      'The plan focuses on upgrading primary health clinics, reducing out-of-pocket costs for essential medicines, and strengthening maternal and pediatric care so families in Delta State — Patani never face avoidable delays when seeking treatment.',
      'Hon. Apara Keme continues to engage local health workers and community leaders across Delta State — Patani to target resources where families need them most.'
    ]
  },
  oversight: {
    meta: 'OVERSIGHT & ACCOUNTABILITY — DELTA STATE — PATANI',
    title: 'Transparent Oversight: Demanding Results for Delta State — Patani',
    aiPrompt: 'What accountability and public oversight reforms does Hon. Apara Keme champion for Delta State — Patani?',
    paragraphs: [
      'Hon. Apara Keme believes public office is a public trust. His accountability agenda centers on open tracking of community infrastructure projects, budgets, and essential services across Delta State — Patani.',
      'Through regular ward town halls and transparent reporting, residents across Delta State — Patani can verify how public commitments translate into completed roads, clean water, and stronger public facilities.',
      'By insisting on strict ethics and measurable delivery, Team Hon. Apara Keme is setting a clear standard for responsive representation.'
    ]
  }
};

const INITIAL_SUGGESTIONS = [
  'What is Hon. Apara Keme’s healthcare plan?',
  'Tell me about clean energy & jobs in Delta State — Patani',
  'How can I volunteer in Delta State — Patani?',
  'How do I check my voter registration?'
];

const STORAGE_KEY = 'apara_keme_ai_chat_history_v1';

// DOM References
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileNav = document.getElementById('mobileNav');
const joinForm = document.getElementById('joinForm');
const joinFeedback = document.getElementById('joinFeedback');
const volunteerForm = document.getElementById('volunteerForm');
const volunteerFeedback = document.getElementById('volunteerFeedback');
const newsModal = document.getElementById('newsModal');
const newsModalMeta = document.getElementById('newsModalMeta');
const newsModalTitle = document.getElementById('newsModalTitle');
const newsModalBody = document.getElementById('newsModalBody');
const newsAskAiBtn = document.getElementById('newsAskAiBtn');
const chatLauncher = document.getElementById('chatLauncher');
const chatDrawer = document.getElementById('chatDrawer');
const chatCloseBtn = document.getElementById('chatCloseBtn');
const chatResetBtn = document.getElementById('chatResetBtn');
const chatMessages = document.getElementById('chatMessages');
const chatSuggestions = document.getElementById('chatSuggestions');
const chatForm = document.getElementById('chatForm');
const chatInput = document.getElementById('chatInput');
const chatSendBtn = document.getElementById('chatSendBtn');
const chatProviderLabel = document.getElementById('chatProviderLabel');
const heroAiStatus = document.getElementById('heroAiStatus');
const toastEl = document.getElementById('toast');

let activeNewsAiPrompt = '';
let chatHistory = [];
let isSendingChat = false;
let toastTimer = null;

function showToast(message) {
  toastEl.textContent = message;
  toastEl.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.hidden = true;
  }, 4200);
}

// ============================================================================
// Mobile Navigation
// ============================================================================
mobileMenuBtn?.addEventListener('click', () => {
  const expanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
  mobileMenuBtn.setAttribute('aria-expanded', String(!expanded));
  mobileNav.hidden = expanded;
});

mobileNav?.querySelectorAll('a, button').forEach((el) => {
  el.addEventListener('click', () => {
    mobileNav.hidden = true;
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
  });
});

// ============================================================================
// Priorities Filter Tabs
// ============================================================================
document.querySelectorAll('.filter-pill').forEach((pill) => {
  pill.addEventListener('click', () => {
    const filter = pill.dataset.filter;
    document.querySelectorAll('.filter-pill').forEach((btn) => {
      const active = btn === pill;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    document.querySelectorAll('.issue-card').forEach((card) => {
      const match = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('is-hidden', !match);
    });
  });
});

// ============================================================================
// Join Team Hon. Apara Keme Form (/api/join)
// ============================================================================
joinForm?.addEventListener('submit', async (e) => {
  e.preventDefault();
  joinFeedback.textContent = '';
  joinFeedback.className = 'form-feedback';

  const email = document.getElementById('joinEmail').value.trim();
  const zip = document.getElementById('joinZip').value.trim();
  const submitBtn = joinForm.querySelector('button[type="submit"]');
  submitBtn.disabled = true;

  try {
    const res = await fetch('/api/join', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, zip }),
    });
    const data = await res.json();
    if (!res.ok) {
      joinFeedback.textContent = data.error || 'Please check your email and postal code.';
      joinFeedback.classList.add('is-error');
    } else {
      joinFeedback.textContent = data.message;
      joinFeedback.classList.add('is-success');
      joinForm.reset();
      showToast('Welcome to Team Hon. Apara Keme!');
    }
  } catch {
    joinFeedback.textContent = 'Connection error. Please try again.';
    joinFeedback.classList.add('is-error');
  } finally {
    submitBtn.disabled = false;
  }
});

// ============================================================================
// Volunteer Form (/api/volunteer) + Event RSVP Pre-fill
// ============================================================================
document.querySelectorAll('[data-rsvp-county]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const location = btn.dataset.rsvpCounty || 'Delta State — Patani';
    const role = btn.dataset.rsvpRole || '';
    const countyInput = document.getElementById('volCounty');
    if (countyInput) countyInput.value = location;

    document.querySelectorAll('#volunteerRoles input[type="checkbox"]').forEach((cb) => {
      if (cb.value === role) cb.checked = true;
    });

    document.getElementById('volunteer')?.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => document.getElementById('volFirstName')?.focus(), 450);
    showToast(`Selected ${role} — finish signing up below!`);
  });
});

volunteerForm?.addEventListener('submit', async (e) => {
  e.preventDefault();
  volunteerFeedback.textContent = '';
  volunteerFeedback.className = 'form-feedback';

  const firstName = document.getElementById('volFirstName').value.trim();
  const lastName = document.getElementById('volLastName').value.trim();
  const email = document.getElementById('volEmail').value.trim();
  const zip = document.getElementById('volZip').value.trim();
  const county = document.getElementById('volCounty').value.trim();
  const interests = Array.from(
    volunteerForm.querySelectorAll('input[name="interests"]:checked')
  ).map((el) => el.value);

  const submitBtn = volunteerForm.querySelector('button[type="submit"]');
  submitBtn.disabled = true;

  try {
    const res = await fetch('/api/volunteer', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ firstName, lastName, email, zip, county, interests }),
    });
    const data = await res.json();
    if (!res.ok) {
      volunteerFeedback.textContent = data.error || 'Please complete all required fields.';
      volunteerFeedback.classList.add('is-error');
    } else {
      volunteerFeedback.textContent = data.message;
      volunteerFeedback.classList.add('is-success');
      volunteerForm.reset();
      showToast('Thank you for volunteering with Team Hon. Apara Keme!');
    }
  } catch {
    volunteerFeedback.textContent = 'Connection error. Please try again.';
    volunteerFeedback.classList.add('is-error');
  } finally {
    submitBtn.disabled = false;
  }
});

// ============================================================================
// News Reader Modal
// ============================================================================
function openModal(modal) {
  modal.hidden = false;
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeModal(modal) {
  modal.hidden = true;
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

document.querySelectorAll('[data-open-news]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const article = NEWS_ARTICLES[btn.dataset.openNews];
    if (!article) return;

    newsModalMeta.textContent = article.meta;
    newsModalTitle.textContent = article.title;
    newsModalBody.innerHTML = '';
    article.paragraphs.forEach((pText) => {
      const p = document.createElement('p');
      p.textContent = pText;
      newsModalBody.appendChild(p);
    });
    activeNewsAiPrompt = article.aiPrompt;
    openModal(newsModal);
  });
});

newsAskAiBtn?.addEventListener('click', () => {
  closeModal(newsModal);
  openChatAndAsk(activeNewsAiPrompt);
});

document.querySelectorAll('[data-close-modal]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const target = document.getElementById(btn.dataset.closeModal);
    if (target) closeModal(target);
  });
});

newsModal?.addEventListener('click', (e) => {
  if (e.target === newsModal) closeModal(newsModal);
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (!newsModal.hidden) closeModal(newsModal);
    if (!chatDrawer.hidden) closeChat();
  }
});

// ============================================================================
// AI Campaign Assistant Chatbot
// ============================================================================
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatInlineMarkdown(escapedLine) {
  let out = escapedLine.replace(
    /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g,
    '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>'
  );
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  return out;
}

function renderSafeMarkdown(markdownText) {
  const lines = String(markdownText || '').split(/\r?\n/);
  const htmlParts = [];
  let inList = false;

  const closeList = () => {
    if (inList) {
      htmlParts.push('</ul>');
      inList = false;
    }
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) {
      closeList();
      continue;
    }
    if (line === '---') {
      closeList();
      htmlParts.push('<hr />');
      continue;
    }
    if (line.startsWith('### ')) {
      closeList();
      htmlParts.push(`<h4>${formatInlineMarkdown(escapeHtml(line.slice(4)))}</h4>`);
      continue;
    }
    if (line.startsWith('- ') || line.startsWith('* ')) {
      if (!inList) {
        htmlParts.push('<ul>');
        inList = true;
      }
      htmlParts.push(`<li>${formatInlineMarkdown(escapeHtml(line.slice(2)))}</li>`);
      continue;
    }
    closeList();
    htmlParts.push(`<p>${formatInlineMarkdown(escapeHtml(line))}</p>`);
  }

  closeList();
  return htmlParts.join('');
}

function saveHistory() {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(chatHistory.slice(-24)));
  } catch {
    // Ignore storage quota errors
  }
}

function appendMessageBubble(role, content) {
  const bubble = document.createElement('div');
  bubble.className = `chat-msg chat-msg--${role}`;
  if (role === 'assistant') {
    bubble.innerHTML = renderSafeMarkdown(content);
  } else {
    bubble.textContent = content;
  }
  chatMessages.appendChild(bubble);
  chatMessages.scrollTop = chatMessages.scrollHeight;
  return bubble;
}

function renderSuggestions(list) {
  chatSuggestions.innerHTML = '';
  (list || []).slice(0, 4).forEach((question) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'chat-suggestion-btn';
    btn.textContent = question;
    btn.addEventListener('click', () => sendChatMessage(question));
    chatSuggestions.appendChild(btn);
  });
}

function showWelcomeMessage() {
  chatMessages.innerHTML = '';
  const welcome =
    'Hi! I’m the **Hon. Apara Keme Campaign AI Assistant** for **Delta State — Patani**. Ask me anything about Hon. Apara Keme’s priorities, clean-energy jobs, healthcare, infrastructure, voter registration, or how to volunteer.';
  appendMessageBubble('assistant', welcome);
  renderSuggestions(INITIAL_SUGGESTIONS);
}

function openChat() {
  chatDrawer.hidden = false;
  chatLauncher.hidden = true;
  chatLauncher.setAttribute('aria-expanded', 'true');
  chatInput.focus();
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function closeChat() {
  chatDrawer.hidden = true;
  chatLauncher.hidden = false;
  chatLauncher.setAttribute('aria-expanded', 'false');
}

function openChatAndAsk(promptText) {
  openChat();
  if (promptText) {
    sendChatMessage(promptText);
  }
}

async function sendChatMessage(rawText) {
  const text = String(rawText || '').trim();
  if (!text || isSendingChat) return;

  isSendingChat = true;
  chatSendBtn.disabled = true;
  chatInput.value = '';
  chatInput.style.height = 'auto';

  appendMessageBubble('user', text);
  chatHistory.push({ role: 'user', content: text });
  saveHistory();

  const typingBubble = document.createElement('div');
  typingBubble.className = 'chat-msg chat-msg--assistant';
  typingBubble.innerHTML =
    '<div class="typing-dots" aria-label="AI Assistant is typing"><span></span><span></span><span></span></div>';
  chatMessages.appendChild(typingBubble);
  chatMessages.scrollTop = chatMessages.scrollHeight;

  try {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message: text,
        history: chatHistory.slice(-10, -1),
      }),
    });
    const data = await res.json();
    typingBubble.remove();

    if (!res.ok) {
      appendMessageBubble(
        'assistant',
        data.error || 'Sorry, I ran into a temporary issue. Please try again.'
      );
    } else {
      appendMessageBubble('assistant', data.reply);
      chatHistory.push({ role: 'assistant', content: data.reply });
      saveHistory();
      renderSuggestions(data.suggestions);
    }
  } catch {
    typingBubble.remove();
    appendMessageBubble(
      'assistant',
      'I could not reach the campaign server right now. Please make sure the server is running and try again.'
    );
  } finally {
    isSendingChat = false;
    chatSendBtn.disabled = false;
    chatInput.focus();
  }
}

chatLauncher?.addEventListener('click', openChat);
chatCloseBtn?.addEventListener('click', closeChat);

chatResetBtn?.addEventListener('click', () => {
  chatHistory = [];
  sessionStorage.removeItem(STORAGE_KEY);
  showWelcomeMessage();
  showToast('Conversation cleared.');
});

document.querySelectorAll('[data-open-chat]').forEach((btn) => {
  btn.addEventListener('click', openChat);
});

document.querySelectorAll('[data-ask-ai]').forEach((btn) => {
  btn.addEventListener('click', () => {
    openChatAndAsk(btn.dataset.askAi);
  });
});

chatForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  sendChatMessage(chatInput.value);
});

chatInput?.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    sendChatMessage(chatInput.value);
  }
});

chatInput?.addEventListener('input', () => {
  chatInput.style.height = 'auto';
  chatInput.style.height = `${Math.min(chatInput.scrollHeight, 110)}px`;
});

async function initApp() {
  try {
    const saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || '[]');
    if (Array.isArray(saved) && saved.length > 0) {
      chatHistory = saved;
      chatMessages.innerHTML = '';
      saved.forEach((turn) => appendMessageBubble(turn.role, turn.content));
      renderSuggestions(INITIAL_SUGGESTIONS);
    } else {
      showWelcomeMessage();
    }
  } catch {
    showWelcomeMessage();
  }

  try {
    const res = await fetch('/api/health');
    if (!res.ok) return;
    const info = await res.json();
    chatProviderLabel.textContent = info.aiLabel || 'Campaign AI Ready';
    if (heroAiStatus && info.aiLabel) {
      heroAiStatus.textContent = `Powered by ${info.aiLabel} • Delta State — Patani Q&A`;
    }
  } catch {
    chatProviderLabel.textContent = 'Offline Mode';
  }
}

initApp();
