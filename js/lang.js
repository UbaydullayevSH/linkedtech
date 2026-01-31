document.addEventListener("DOMContentLoaded", () => {
  const langSelector = document.getElementById("lang");

  function loadLanguage(lang) {
    fetch(`./lang/${lang}.json`)  // путь к файлу правильный
      .then(res => {
        if (!res.ok) throw new Error("Language file not found");
        return res.json();
      })
      .then(translations => {

        // обычный текст
        document.querySelectorAll("[data-i18n]").forEach(el => {
          const keys = el.dataset.i18n.split(".");
          let text = translations;
          keys.forEach(key => text = text?.[key]);
          if (text) el.textContent = text;
        });

        // placeholder для input и textarea
        document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
          const keys = el.dataset.i18nPlaceholder.split(".");
          let text = translations;
          keys.forEach(key => text = text?.[key]);
          if (text) el.placeholder = text;
        });

      })
      .catch(err => console.error("Language load error:", err));
  }

  // Загружаем язык из localStorage или по умолчанию 'en'
  const savedLang = localStorage.getItem("lang") || "en";
  langSelector.value = savedLang;
  loadLanguage(savedLang);

  // Смена языка через select
  langSelector.addEventListener("change", e => {
    const lang = e.target.value;
    localStorage.setItem("lang", lang);
    loadLanguage(lang);
  });
});
