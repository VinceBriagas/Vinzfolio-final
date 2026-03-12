// ===== CURSOR =====
const cursor = document.getElementById("cursor");
const ring = document.getElementById("cursorRing");
let mx = 0,
    my = 0,
    rx = 0,
    ry = 0;
document.addEventListener("mousemove", (e) => {
    mx = e.clientX;
    my = e.clientY;
    cursor.style.left = mx + "px";
    cursor.style.top = my + "px";
});
function animateRing() {
    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;
    ring.style.left = rx + "px";
    ring.style.top = ry + "px";
    requestAnimationFrame(animateRing);
}
animateRing();
document
    .querySelectorAll(
        "a, button, .project-card, .blog-card, .skill-category, .interest-tag, .soft-skill-item"
    )
    .forEach((el) => {
        el.addEventListener("mouseenter", () => {
            cursor.classList.add("hover");
            ring.classList.add("hover");
        });
        el.addEventListener("mouseleave", () => {
            cursor.classList.remove("hover");
            ring.classList.remove("hover");
        });
    });

// ===== NAVBAR =====
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 50);
});

// ===== HAMBURGER =====
const hamburger = document.getElementById("hamburger");
const mobileMenu = document.getElementById("mobileMenu");
hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("open");
    mobileMenu.classList.toggle("open");
    document.body.style.overflow = mobileMenu.classList.contains("open")
        ? "hidden"
        : "";
});
document.querySelectorAll(".mob-link").forEach((link) => {
    link.addEventListener("click", () => {
        hamburger.classList.remove("open");
        mobileMenu.classList.remove("open");
        document.body.style.overflow = "";
    });
});

// ===== TYPING EFFECT =====
const roles = [
    "Full-Stack Developer daw",
    "Editor",
    "UI/UX Designer",
    "Frontend Developer",
];
let roleIndex = 0,
    charIndex = 0,
    deleting = false;
const typingEl = document.getElementById("typingText");
function type() {
    const current = roles[roleIndex];
    typingEl.textContent = deleting
        ? current.slice(0, charIndex--)
        : current.slice(0, charIndex++);
    if (!deleting && charIndex > current.length) {
        deleting = true;
        setTimeout(type, 1800);
        return;
    }
    if (deleting && charIndex < 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        charIndex = 0;
        setTimeout(type, 400);
        return;
    }
    setTimeout(type, deleting ? 45 : 80);
}
type();

// ===== SCROLL REVEAL =====
const reveals = document.querySelectorAll(".reveal");
const revealObs = new IntersectionObserver(
    (entries) => {
        entries.forEach((e) => {
            if (e.isIntersecting) {
                e.target.classList.add("visible");
            }
        });
    },
    { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
);
reveals.forEach((el) => revealObs.observe(el));

// ===== SKILL BARS =====
const skillFills = document.querySelectorAll(".skill-fill");
const skillObs = new IntersectionObserver(
    (entries) => {
        entries.forEach((e) => {
            if (e.isIntersecting) {
                const fill = e.target;
                fill.style.width = fill.dataset.width + "%";
                skillObs.unobserve(fill);
            }
        });
    },
    { threshold: 0.3 }
);
skillFills.forEach((el) => skillObs.observe(el));

// ===== CONTACT FORM =====
document.getElementById("formSubmit").addEventListener("click", () => {
    const name = document.getElementById("formName").value.trim();
    const email = document.getElementById("formEmail").value.trim();
    const message = document.getElementById("formMessage").value.trim();
    if (!name || !email || !message) {
        alert("Please fill in required fields.");
        return;
    }
    document.getElementById("formSubmit").textContent = "Sending...";
    setTimeout(() => {
        document.querySelector(".contact-form").style.display = "none";
        document.getElementById("formSuccess").style.display = "block";
    }, 1200);
});

// ===== ACTIVE NAV =====
const sections = document.querySelectorAll("section[id]");
const navLinks2 = document.querySelectorAll(".nav-links a");
const activeObs = new IntersectionObserver(
    (entries) => {
        entries.forEach((e) => {
            if (e.isIntersecting) {
                navLinks2.forEach((a) => (a.style.color = ""));
                const active = document.querySelector(
                    `.nav-links a[href="#${e.target.id}"]`
                );
                if (active) active.style.color = "var(--purple-bright)";
            }
        });
    },
    { threshold: 0.5 }
);
sections.forEach((s) => activeObs.observe(s));

// ===== AI CHAT =====
const chatToggle = document.getElementById("chatToggle");
const chatWindow = document.getElementById("chatWindow");
const chatClose = document.getElementById("chatClose");
const chatInput = document.getElementById("chatInput");
const chatSend = document.getElementById("chatSend");
const chatMessages = document.getElementById("chatMessages");
const chatBadge = document.getElementById("chatBadge");

let chatOpen = false;
let messageHistory = [];

const systemPrompt = `You are VinzBot, the AI assistant for Mark Vincent C. Briagas's developer portfolio website (Vinzfolio). You are friendly, concise, and helpful. You help visitors learn about Mark, his projects, skills, and how to get in touch.

Here's what you know about Mark:
- Full name: Mark Vincent C. Briagas
- Role: Full-Stack Developer based in the Philippines, open to remote work
- Email: hello@vinzfolio.dev
- Experience: 3+ years, 20+ projects, 12+ open source contributions

Skills: TypeScript, JavaScript, React, Next.js, Node.js, Python, FastAPI, PostgreSQL, MongoDB, Redis, Docker, AWS, Git, CSS, Vue.js, Rust/WASM

Projects:
1. DevFlow - Dev Workflow Manager (Next.js, PostgreSQL, Prisma, tRPC)
2. AuthKit - Auth Microservice (Node.js, JWT, Redis, TypeScript)
3. Analytiq - Web Analytics Dashboard (Python, FastAPI, React)
4. CLIBot - Terminal AI Assistant (Python, OpenAI, Click)
5. VinzUI - Component Library (CSS, PostCSS, Storybook)
6. Srchly - In-Browser Search Engine (Rust, WASM, TypeScript)

Blog topics: React performance, API design, Docker, Open Source contributions, CSS Container Queries, Advanced TypeScript patterns

Interests: Web Performance, Open Source, Developer Tools, UI Engineering, Tech Writing, API Design

Career goals: Build impactful products, contribute to open source, grow as a full-stack engineer

Keep responses short (2-4 sentences max unless listing things). Be conversational and professional. If asked about availability, say Mark is open to new projects and freelance work. Always encourage visitors to use the contact form or email for serious inquiries.`;

function toggleChat() {
    chatOpen = !chatOpen;
    if (chatOpen) {
        chatWindow.classList.add("open");
        chatBadge.style.display = "none";
        setTimeout(() => chatInput.focus(), 300);
        if (chatMessages.children.length === 0) {
            setTimeout(
                () =>
                    addBotMessage(
                        "Hey there! 👋 I'm **VinzBot**, Mark's AI assistant. Ask me anything about his work, skills, projects, or how to get in touch!"
                    ),
                400
            );
        }
    } else {
        chatWindow.classList.remove("open");
    }
}

chatToggle.addEventListener("click", toggleChat);
chatClose.addEventListener("click", () => {
    chatOpen = true;
    toggleChat();
});

function addMessage(role, text, isTyping = false) {
    const wrap = document.createElement("div");
    wrap.className = `chat-msg ${role}${isTyping ? " typing-msg" : ""}`;
    if (role === "bot") {
        wrap.innerHTML = `<div class="chat-avatar">V</div><div class="chat-bubble">${
            isTyping
                ? '<span class="typing-dots"><span></span><span></span><span></span></span>'
                : renderMarkdown(text)
        }</div>`;
    } else {
        wrap.innerHTML = `<div class="chat-bubble">${escapeHtml(text)}</div>`;
    }
    chatMessages.appendChild(wrap);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    return wrap;
}

function addBotMessage(text) {
    addMessage("bot", text);
}
function addUserMessage(text) {
    addMessage("user", text);
}

function escapeHtml(t) {
    return t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function renderMarkdown(text) {
    return text
        .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
        .replace(/\*(.*?)\*/g, "<em>$1</em>")
        .replace(/`(.*?)`/g, "<code>$1</code>")
        .replace(/\n/g, "<br>");
}

async function sendMessage() {
    const text = chatInput.value.trim();
    if (!text) return;
    chatInput.value = "";
    chatInput.style.height = "auto";
    chatSend.disabled = true;

    addUserMessage(text);
    messageHistory.push({ role: "user", content: text });

    const typingEl = addMessage("bot", "", true);

    try {
        const response = await fetch("https://api.anthropic.com/v1/messages", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                model: "claude-sonnet-4-20250514",
                max_tokens: 1000,
                system: systemPrompt,
                messages: messageHistory,
            }),
        });
        const data = await response.json();
        const reply =
            data.content?.[0]?.text ||
            "Sorry, I couldn't get a response. Please try again!";
        typingEl.remove();
        addBotMessage(reply);
        messageHistory.push({ role: "assistant", content: reply });
        if (messageHistory.length > 20)
            messageHistory = messageHistory.slice(-20);
    } catch (err) {
        typingEl.remove();
        addBotMessage(
            "Hmm, I'm having trouble connecting right now. Try emailing **hello@vinzfolio.dev** directly!"
        );
    }
    chatSend.disabled = false;
    chatInput.focus();
}

chatSend.addEventListener("click", sendMessage);
chatInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
    }
});
chatInput.addEventListener("input", function () {
    this.style.height = "auto";
    this.style.height = Math.min(this.scrollHeight, 100) + "px";
});

// Cursor hover for chat elements
[chatToggle, chatClose, chatSend].forEach((el) => {
    el.addEventListener("mouseenter", () => {
        cursor.classList.add("hover");
        ring.classList.add("hover");
    });
    el.addEventListener("mouseleave", () => {
        cursor.classList.remove("hover");
        ring.classList.remove("hover");
    });
});

// Show badge after 5s if chat never opened
setTimeout(() => {
    if (!chatOpen && chatBadge) chatBadge.style.display = "flex";
}, 5000);
