(function () {
  if (window.__rebShareWidgetLoaded) return;
  window.__rebShareWidgetLoaded = true;

  var path = window.location.pathname.toLowerCase();
  var pageUrl = window.location.origin + window.location.pathname;
  var tgUrl = "https://t.me/rebtoolbox_in";

  var shareText =
    "Bhai ye 100% Free Student & Sarkari Exam Toolkit dekh (Zero Login, Zero Watermark) — Photo Resizer, Dark PDF to White Book, Resume Maker aur Typing Test sab ek jagah:\n" +
    pageUrl +
    "\n\nDaily Free Exam Tools ke liye Telegram join kar lo: " +
    tgUrl;

  if (path.indexOf("notepress") !== -1) {
    shareText =
      "Bhai PW / Allen / Unacademy ke kaale (dark) coaching PDFs ko 1 click mein white printable book bana le — printout ka 70% kharcha bachega (100% Free):\n" +
      pageUrl +
      "\n\nMore Free Study Tools: " +
      tgUrl;
  } else if (path.indexOf("sarkariphotoresizer") !== -1) {
    shareText =
      "Sarkari Form ke liye Photo, Signature aur Thumb ko exact 20KB / 50KB aur pixel size mein 2 second mein resize kar lo (100% Free & Private):\n" +
      pageUrl +
      "\n\nMore Free Exam Tools: " +
      tgUrl;
  } else if (path.indexOf("resumebiodata") !== -1) {
    shareText =
      "Bina Rs.299 diye aur bina watermark ke phone se 2 minute mein clean Job Resume ya Shaadi Biodata PDF bana lo (100% Free):\n" +
      pageUrl +
      "\n\nMore Free Tools: " +
      tgUrl;
  } else if (path.indexOf("rebtyping") !== -1) {
    shareText =
      "SSC, RRB NTPC aur High Court ke liye Backspace Lock wala Free Typing Test + Sarkari Form Age & Negative Marking Calculator try karo:\n" +
      pageUrl +
      "\n\nMore Free Exam Tools: " +
      tgUrl;
  }

  var waLink = "https://api.whatsapp.com/send?text=" + encodeURIComponent(shareText);

  var bar = document.createElement("div");
  bar.id = "reb-viral-bar";
  bar.style.cssText =
    "position:fixed;bottom:14px;right:14px;z-index:9999;display:flex;align-items:center;gap:8px;font-family:system-ui,-apple-system,sans-serif;";

  var tgBtn = document.createElement("a");
  tgBtn.href = tgUrl;
  tgBtn.target = "_blank";
  tgBtn.rel = "noopener";
  tgBtn.textContent = "✈️ Telegram";
  tgBtn.style.cssText =
    "background:#0f172a;color:#ffffff;font-size:12px;font-weight:700;padding:10px 14px;border-radius:999px;text-decoration:none;box-shadow:0 6px 18px rgba(15,23,42,0.22);border:1px solid rgba(255,255,255,0.15);";

  var waBtn = document.createElement("a");
  waBtn.href = waLink;
  waBtn.target = "_blank";
  waBtn.rel = "noopener";
  waBtn.textContent = "📲 Share on WhatsApp";
  waBtn.style.cssText =
    "background:#16a34a;color:#ffffff;font-size:12.5px;font-weight:800;padding:10px 16px;border-radius:999px;text-decoration:none;box-shadow:0 6px 20px rgba(22,163,74,0.32);";

  bar.appendChild(tgBtn);
  bar.appendChild(waBtn);

  function mount() {
    if (!document.getElementById("reb-viral-bar") && document.body) {
      document.body.appendChild(bar);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
