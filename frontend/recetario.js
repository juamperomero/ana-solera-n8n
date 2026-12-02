

const RECIPE_PROMPTS = {
  es: (dish) => `Dame la receta completa de ${dish}, por favor.`,
  en: (dish) => `Could you give me the full recipe for ${dish}, please?`,
  fr: (dish) => `Pourriez-vous me donner la recette complète de ${dish}, s'il vous plaît ?`,
  de: (dish) => `Könnten Sie mir bitte das vollständige Rezept für ${dish} geben?`,
  it: (dish) => `Potresti darmi la ricetta completa di ${dish}, per favore?`,
  pt: (dish) => `Poderia me dar a receita completa de ${dish}, por favor?`,
  nl: (dish) => `Kunt u mij alstublieft het volledige recept voor ${dish} geven?`,
  sv: (dish) => `Skulle du kunna ge mig hela receptet för ${dish}, tack?`,
  zh: (dish) => `请给我${dish}的完整食谱。`,
  ja: (dish) => `${dish}の詳しいレシピを教えてください。`,
  pl: (dish) => `Czy mógłbyś podać mi pełny przepis na ${dish}, proszę?`
};

function getUserLang() {
  const stored = localStorage.getItem('user_lang');
  if (stored && RECIPE_PROMPTS[stored]) return stored;
  const browserLang = (navigator.language || 'es').slice(0, 2).toLowerCase();
  return RECIPE_PROMPTS[browserLang] ? browserLang : 'es';
}

function setLang(lang) {
  if (!RECIPE_PROMPTS[lang]) return;
  localStorage.setItem('user_lang', lang);
  refreshLangSelector();
}

function refreshLangSelector() {
  const select = document.getElementById('lang-select');
  if (select) {
    select.value = getUserLang();
  }
}

function askForRecipe(dishNameEs) {
  const lang = getUserLang();
  const question = RECIPE_PROMPTS[lang](dishNameEs);
  window.location.href = `index.html?pregunta=${encodeURIComponent(question)}`;
}

document.addEventListener('DOMContentLoaded', refreshLangSelector);