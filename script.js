const stories = {
  engineer: {
    category: "Technology",
    title: "Senior Frontend Engineer",
    byline: "Northwind Labs · Remote — US · $100K-$135K",
    applyUrl: "https://wellfound.com/jobs",
    paragraphs: [
      "Northwind Labs is hiring a Senior Frontend Engineer to build thoughtful, accessible product experiences used by distributed teams.",
      "You should bring strong JavaScript and React skills, experience with design systems, and a collaborative approach to shipping reliable web applications.",
      "This role offers remote-first work, flexible hours, a learning budget, and a benefits package. Always verify location requirements and salary details on the employer's application page."
    ]
  },
  designer: {
    category: "Design",
    title: "Product Designer",
    byline: "Atlas Studio · Hybrid — London · $85K-$110K",
    applyUrl: "https://www.linkedin.com/jobs/",
    paragraphs: [
      "Atlas Studio is looking for a Product Designer to shape clear, useful digital products from early concepts through launch.",
      "The team values strong visual craft, user research, prototyping, and the ability to explain design decisions with confidence.",
      "Two openings are available. Review the employer's current listing to confirm hybrid attendance, portfolio requirements, and application instructions."
    ]
  },
  marketing: {
    category: "Marketing",
    title: "Growth Marketing Manager",
    byline: "Goodday Co. · Remote — Global · $75K-$95K",
    applyUrl: "https://remote.com/jobs",
    paragraphs: [
      "Goodday Co. is seeking a Growth Marketing Manager to plan experiments, improve conversion, and build repeatable acquisition programs.",
      "Experience with campaign analytics, lifecycle marketing, landing-page testing, and cross-functional collaboration will be especially useful.",
      "The position is listed as contract work. Confirm the engagement length, time-zone coverage, and payment terms before applying."
    ]
  },
  support: {
    category: "Customer support",
    title: "Customer Success Specialist",
    byline: "Brightdesk · Remote — Europe · $48K-$62K",
    applyUrl: "https://www.flexjobs.com/",
    paragraphs: [
      "Brightdesk is hiring a Customer Success Specialist to help customers get value from a growing software platform.",
      "You will handle thoughtful onboarding, answer product questions, identify risks, and share feedback with the broader team.",
      "The role is remote across Europe. Check the official vacancy for eligible countries, working hours, and benefits."
    ]
  },
  writer: {
    category: "Writing",
    title: "B2B Content Strategist",
    byline: "Paperlane · Remote — US · $55K-$72K",
    applyUrl: "https://www.indeed.com/q-content-strategist-jobs.html",
    paragraphs: [
      "Paperlane is looking for a B2B Content Strategist who can turn customer insights into useful editorial plans and clear, engaging writing.",
      "The role combines audience research, content calendars, editing, and performance analysis across digital channels.",
      "A flexible schedule is advertised. Review the latest official listing for schedule expectations, location limits, and the application deadline."
    ]
  },
  analyst: {
    category: "Technology",
    title: "Junior Data Analyst",
    byline: "Metric Works · Remote — Canada · $65K-$82K",
    applyUrl: "https://ca.indeed.com/q-data-analyst-jobs.html",
    paragraphs: [
      "Metric Works is hiring a Junior Data Analyst to investigate data, prepare reports, and help teams make practical decisions.",
      "A strong foundation in SQL and spreadsheets is important, along with curiosity, attention to detail, and clear communication.",
      "Training is provided for the right candidate. Confirm work authorization and on-the-job requirements on the official application page."
    ]
  }
};

const cards = [...document.querySelectorAll(".story-card")];
const categoryButtons = [...document.querySelectorAll(".category-button")];
const searchInput = document.querySelector("#story-search");
const resultsMessage = document.querySelector("#results-message");
const emptyState = document.querySelector("#empty-state");
const resetButton = document.querySelector(".reset-filters");
let activeCategory = "all";

function filterStories() {
  const query = searchInput.value.trim().toLocaleLowerCase();
  let visibleCount = 0;

  for (const card of cards) {
    const matchesCategory = activeCategory === "all" || card.dataset.category === activeCategory;
    const matchesSearch = !query || card.textContent.toLocaleLowerCase().includes(query);
    const isVisible = matchesCategory && matchesSearch;
    card.hidden = !isVisible;
    if (isVisible) visibleCount += 1;
  }

  emptyState.hidden = visibleCount > 0;
  resultsMessage.textContent = query ? `${visibleCount} ${visibleCount === 1 ? "role" : "roles"} found` : "";
}

categoryButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeCategory = button.dataset.category;
    categoryButtons.forEach((item) => {
      const isActive = item === button;
      item.classList.toggle("is-active", isActive);
      item.setAttribute("aria-pressed", String(isActive));
    });
    filterStories();
  });
});

searchInput.addEventListener("input", filterStories);
resetButton.addEventListener("click", () => {
  activeCategory = "all";
  searchInput.value = "";
  categoryButtons.forEach((button) => {
    const isActive = button.dataset.category === "all";
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
  filterStories();
  searchInput.focus();
});

const storyDialog = document.querySelector("#story-dialog");
const dialogCategory = document.querySelector("#dialog-category");
const dialogTitle = document.querySelector("#dialog-title");
const dialogByline = document.querySelector("#dialog-byline");
const dialogContent = document.querySelector("#dialog-content");
const dialogApply = document.querySelector("#dialog-apply");

document.querySelectorAll("[data-story]").forEach((button) => {
  button.addEventListener("click", () => {
    const story = stories[button.dataset.story];
    if (!story) return;

    dialogCategory.innerHTML = `<span class="eyebrow-line"></span> ${story.category}`;
    dialogTitle.textContent = story.title;
    dialogByline.textContent = story.byline;
    dialogApply.href = story.applyUrl;
    dialogContent.replaceChildren(...story.paragraphs.map((paragraph) => {
      const element = document.createElement("p");
      element.textContent = paragraph;
      return element;
    }));
    storyDialog.showModal();
  });
});

document.querySelector(".dialog-close").addEventListener("click", () => storyDialog.close());
storyDialog.addEventListener("click", (event) => {
  if (event.target === storyDialog) storyDialog.close();
});

const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");
menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  primaryNav.classList.toggle("is-open", !isOpen);
});
primaryNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    primaryNav.classList.remove("is-open");
  });
});

const newsletterForm = document.querySelector("#newsletter-form");
const formMessage = document.querySelector("#form-message");
newsletterForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!newsletterForm.reportValidity()) return;

  const email = document.querySelector("#email-address").value.trim();
  formMessage.textContent = `You're on the demo list for ${email}. No email is sent or stored.`;
  formMessage.classList.add("is-success");
  newsletterForm.reset();
});
