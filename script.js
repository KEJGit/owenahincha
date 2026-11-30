const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-nav");

menuButton.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  navigation.classList.toggle("is-open", !isOpen);
});

navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuButton.setAttribute("aria-expanded", "false");
    navigation.classList.remove("is-open");
  }
});

document.querySelector("#year").textContent = new Date().getFullYear();

const ads = window.owenahinchaAds;
const adControls = document.querySelector("#ad-controls");
const adButton = document.querySelector("#ad-consent");
const adStatus = document.querySelector("#ad-status");
const adContainer = document.querySelector("#google-ad");
const adPlaceholder = document.querySelector("#ad-placeholder");
const consentKey = "owenahincha-google-ads";

if (ads && /^ca-pub-\d+$/.test(ads.publisherId)) {
  adControls.hidden = false;
  let allowed = false;
  try {
    allowed = localStorage.getItem(consentKey) === "allowed";
  } catch (error) {
    adStatus.textContent = "Your browser could not save ad preferences. Your choice applies to this visit only.";
  }

  const updateAds = () => {
    adButton.textContent = allowed ? "Withdraw Google ads permission" : "Allow Google ads";
    if (!allowed) return;

    const hasManualSlot = /^\d+$/.test(ads.slotId);
    if (hasManualSlot) {
      adPlaceholder.hidden = true;
      adContainer.hidden = false;
      const slot = adContainer.querySelector(".adsbygoogle");
      slot.dataset.adClient = ads.publisherId;
      slot.dataset.adSlot = ads.slotId;
    }
    const script = document.createElement("script");
    script.async = true;
    script.crossOrigin = "anonymous";
    script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(ads.publisherId)}`;
    script.onerror = () => {
      adStatus.textContent = "Google ads could not be loaded.";
    };
    document.head.appendChild(script);
    if (hasManualSlot) {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    }
  };

  adButton.addEventListener("click", () => {
    allowed = !allowed;
    try {
      localStorage.setItem(consentKey, allowed ? "allowed" : "denied");
    } catch (error) {
      adStatus.textContent = "Your browser could not save ad preferences. Your choice applies to this visit only.";
    }
    if (!allowed) {
      location.reload();
      return;
    }
    updateAds();
  });
  updateAds();
}
