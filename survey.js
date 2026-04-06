const SURVEY_STORAGE_KEY = "abank-survey-answers";
const form = document.querySelector(".survey-form");
const statusMessage = document.getElementById("statusMessage");
const currentSearch = window.location.search || "";

const withCurrentSearch = (url) => {
  if (!url) return url;

  const target = new URL(url, window.location.href);
  if (currentSearch) {
    target.search = currentSearch;
  }

  return `${target.pathname}${target.search}${target.hash}`;
};

const setStatus = (message, type = "") => {
  if (!statusMessage) return;
  statusMessage.textContent = message;
  statusMessage.className = "status";
  if (type) statusMessage.classList.add(`is-${type}`);
};

const getSurveyValue = () => {
  const selected = form.querySelector("input[name='answer']:checked");
  if (selected) {
    return selected.value;
  }

  const quantityInput = form.querySelector("input[name='quantity']");
  if (quantityInput) {
    const value = quantityInput.value.trim();
    if (!value) return "";

    const numericValue = Number(value);
    if (!Number.isInteger(numericValue) || numericValue < 1 || numericValue > 10) {
      return null;
    }

    return String(numericValue);
  }

  return "";
};

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const value = getSurveyValue();
    if (value === "") {
      setStatus("Будь ласка, виберіть одну з відповідей.", "error");
      return;
    }

    if (value === null) {
      setStatus("Будь ласка, введіть число від 1 до 10.", "error");
      return;
    }

    const step = document.body.dataset.surveyStep;
    const nextUrl = form.dataset.next;
    const answers = JSON.parse(localStorage.getItem(SURVEY_STORAGE_KEY) || "{}");
    answers[`step_${step}`] = value;
    localStorage.setItem(SURVEY_STORAGE_KEY, JSON.stringify(answers));

    window.location.href = withCurrentSearch(nextUrl);
  });
}

const completeLink = document.querySelector("[data-survey-complete-link]");
if (completeLink) {
  completeLink.href = withCurrentSearch(completeLink.getAttribute("href"));
}
