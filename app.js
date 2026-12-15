(() => {
  const config = window.SITE_CONFIG || {};
  const contactButton = document.getElementById("contact-button");
  const contactNote = document.getElementById("contact-note");
  const socialLinks = document.getElementById("social-links");
  const contactOptions = [];

  if (config.phone) {
    const digits = config.phone.replace(/\D/g, "");
    if (digits) {
      contactButton.href = `https://wa.me/${digits}`;
      contactButton.textContent = "Chat on WhatsApp ↗";
      contactButton.hidden = false;
      contactOptions.push("WhatsApp");
    }
  } else if (config.email) {
    contactButton.href = `mailto:${config.email}`;
    contactButton.textContent = "Email Sunil ↗";
    contactButton.hidden = false;
    contactOptions.push("email");
  }

  [
    ["facebook", "Facebook"],
    ["instagram", "Instagram"]
  ].forEach(([key, label]) => {
    const url = config[key];
    if (!url) return;
    try {
      const parsed = new URL(url);
      if (parsed.protocol !== "https:") return;
      const link = document.createElement("a");
      link.href = parsed.href;
      link.textContent = label;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      socialLinks.append(link);
      contactOptions.push(label);
    } catch {
      return;
    }
  });

  if (socialLinks.childElementCount) socialLinks.hidden = false;
  if (contactOptions.length) contactNote.hidden = true;
  document.getElementById("year").textContent = new Date().getFullYear();
})();
