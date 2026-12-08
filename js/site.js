(function () {
  const page = document.body.dataset.page || "home";
  const logo = `<svg width="28" height="28" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#e25c1c"/><path d="M32 10 L32 32 L48 18 A22 22 0 0 0 32 10Z" fill="#f6c48a"/><path d="M54 32 L32 32 L46 48 A22 22 0 0 0 54 32Z" fill="#f0a35a"/><path d="M32 54 L32 32 L16 46 A22 22 0 0 0 32 54Z" fill="#f6c48a"/><path d="M10 32 L32 32 L18 16 A22 22 0 0 0 10 32Z" fill="#f0a35a"/><circle cx="32" cy="32" r="6" fill="#fbf7f0"/></svg>`;
  const productOn = page === "product" || page === "orenji";
  const mark = (id) => id === page ? ' aria-current="page"' : "";

  document.getElementById("site-header").innerHTML = `
    <a class="brand" href="index.html">${logo} Joyntus</a>
    <div class="header-tools">
      <div class="lang" role="group" aria-label="Language">
        <button type="button" data-lang="en">EN</button>
        <button type="button" data-lang="zh-Hant">繁</button>
        <button type="button" data-lang="zh-Hans">简</button>
      </div>
      <button class="nav-toggle" type="button" data-i18n-aria="nav.menu" data-i18n="nav.menu">Menu</button>
      <nav class="nav">
        <div class="menu${productOn ? " on" : ""}">
          <a href="product.html" data-i18n="nav.product"${productOn ? ' aria-current="page"' : ""}>Product</a>
          <div class="menu-panel">
            <a href="orenji.html" data-i18n="nav.orenji"${mark("orenji")}>Orenji</a>
          </div>
        </div>
        <a href="membership.html" data-i18n="nav.membership"${mark("membership")}>Membership</a>
        <a href="about.html" data-i18n="nav.about"${mark("about")}>About</a>
        <a class="nav-cta" href="membership.html" data-i18n="nav.join">Join</a>
      </nav>
    </div>`;

  document.getElementById("site-footer").innerHTML = `
    <div class="wrap">
      <div class="foot-grid">
        <div>
          <strong>Joyntus</strong>
          <p data-i18n="foot.tagline">Join us for the joy of movement. Nutritional support for adults who want to stay mobile.</p>
        </div>
        <div>
          <strong data-i18n="foot.product">Product</strong>
          <ul>
            <li><a href="product.html" data-i18n="nav.product">Product</a></li>
            <li><a href="orenji.html">Orenji</a></li>
            <li><a href="membership.html" data-i18n="nav.membership">Membership</a></li>
            <li><a href="about.html" data-i18n="nav.aboutLong">About Joyntus</a></li>
          </ul>
        </div>
        <div>
          <strong data-i18n="foot.hk">Hong Kong</strong>
          <p data-i18n="foot.hkBody">Joyntus is based in Hong Kong.</p>
        </div>
      </div>
      <p class="legal" data-i18n="foot.legal">Orenji is a nutritional supplement. It is not a medicine and is not for the diagnosis, treatment, cure or prevention of any disease. Read the label. Anyone who is pregnant, on medication, or under specialist care should decide with a qualified practitioner. Advertising in Hong Kong follows the Undesirable Medical Advertisements Ordinance and Centre for Food Safety labelling rules.</p>
    </div>`;

  const header = document.querySelector(".site-header");
  const nav = document.querySelector(".nav");
  document.querySelector(".nav-toggle").addEventListener("click", () => nav.classList.toggle("open"));
  nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => nav.classList.remove("open")));
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 8);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  let lang = "en";
  try { lang = localStorage.getItem("joyntus-lang") || "en"; } catch (e) { /* ignore */ }
  window.JoyntusI18n.apply(lang);
  document.querySelectorAll("[data-lang]").forEach((btn) => {
    btn.addEventListener("click", () => window.JoyntusI18n.apply(btn.dataset.lang));
  });
})();
