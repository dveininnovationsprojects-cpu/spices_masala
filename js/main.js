
document.addEventListener("DOMContentLoaded", () => {
  initYear();
  initNav();
  initChatbot();
  initContactForm();
});

function initYear() {
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
}

function initNav() {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".main-nav");
  if (!toggle || !nav) return;
  toggle.addEventListener("click", () => {
    nav.classList.toggle("open");
  });
}

function initChatbot() {
  const root = document.getElementById("chatbot-root");
  if (!root) return;

  const toggle = document.createElement("button");
  toggle.className = "chatbot-toggle";
  toggle.textContent = "🧡";
  root.appendChild(toggle);

  const win = document.createElement("div");
  win.className = "chatbot-window";
  win.style.display = "none";
  win.innerHTML = `
    <div class="chatbot-header">
      <span>Masala Guide</span>
      <small style="font-size:0.7rem;">Dishes · Blends · Heat level</small>
    </div>
    <div class="chatbot-body" id="chatBody"></div>
    <div class="chatbot-input">
      <input type="text" id="chatInput" placeholder="Type: dal, biryani, chai, grill, sambar..." />
      <button id="chatSend">Send</button>
    </div>
  `;
  root.appendChild(win);

  const body = win.querySelector("#chatBody");
  const input = win.querySelector("#chatInput");
  const send = win.querySelector("#chatSend");

  function addMessage(text, type) {
    const msg = document.createElement("div");
    msg.className = "chat-msg " + type;
    msg.textContent = text;
    body.appendChild(msg);
    body.scrollTop = body.scrollHeight;
  }

  addMessage(
    "Namaste! I’m your Masala Guide. Tell me what you’re cooking — dal, biryani, paneer, grill, chai, sambar — and I’ll suggest jars from this site.",
    "bot"
  );

  toggle.addEventListener("click", () => {
    win.style.display = win.style.display === "none" ? "flex" : "none";
  });

  function handleSend() {
    const text = input.value.trim();
    if (!text) return;
    addMessage(text, "user");
    input.value = "";
    respondToUser(text, addMessage);
  }

  send.addEventListener("click", handleSend);
  input.addEventListener("keyup", (e) => {
    if (e.key === "Enter") handleSend();
  });
}

function respondToUser(text, addMessage) {
  const t = text.toLowerCase();

  if (t.includes("dal") || t.includes("dhal") || t.includes("lentil")) {
    addMessage(
      "For dal: start with turmeric, cumin seeds and Kashmiri chilli for tadka. Finish with a pinch of North Kitchen Garam Masala.",
      "bot"
    );
  } else if (t.includes("biryani") || t.includes("pulao") || t.includes("rice")) {
    addMessage(
      "For biryani/pulao: use whole spices (cloves, cardamom, pepper, bay leaf) plus a touch of North Kitchen Garam Masala at the end.",
      "bot"
    );
  } else if (t.includes("chai") || t.includes("tea") || t.includes("masala chai")) {
    addMessage(
      "For masala chai: add Masala Chai Companion blend along with crushed ginger for a warm, balanced cup.",
      "bot"
    );
  } else if (t.includes("grill") || t.includes("tikka") || t.includes("tandoori") || t.includes("bbq")) {
    addMessage(
      "For grills & tikkas: marinade with Smoked Tandoori Rub, lemon, yoghurt and salt. Great with paneer, veggies or meats.",
      "bot"
    );
  } else if (t.includes("sambar") || t.includes("idli") || t.includes("dosa")) {
    addMessage(
      "For South-style sambar: Everyday Sambar Podi + turmeric for boiling, then a mustard-seed tadka in coconut oil.",
      "bot"
    );
  } else if (t.includes("fish") || t.includes("seafood") || t.includes("prawn") || t.includes("coastal")) {
    addMessage(
      "For coastal curries: use Byadgi chilli powder, turmeric and Coastal Kokum Curry Base blend with coconut milk.",
      "bot"
    );
  } else {
    addMessage(
      "Lovely! This is a front-end demo, so I can’t adjust quantities automatically — but you can match jars and blends from the Spice Shop, Blends and Recipes pages for your dish.",
      "bot"
    );
  }
}

function initContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Thank you! Your message has been recorded for this demo site. In production, this would reach the Masala Mandala team.");
    form.reset();
  });
}
