const users = [
  {
    key: "SYN-001",
    label: "Desktop knowledge worker",
    current: "Microsoft 365 Enterprise E3",
    proposed: "Microsoft 365 Enterprise E3",
    change: "Retain",
    confidence: "High",
    why: "The synthetic user requires desktop applications and managed-device access. Retaining the current entitlement preserves those capabilities while the monthly cost is marked unavailable.",
    evidence: [
      "Observed: desktop Office use is reported for this synthetic profile.",
      "Client-stated: managed-device access is marked as required.",
      "Catalog: cost and eligibility fields are placeholders, not final purchase advice."
    ],
    questions: ["Confirm the managed-device standard.", "Confirm whether any legacy add-on is still required."]
  },
  {
    key: "SYN-002",
    label: "Browser-first employee",
    current: "Microsoft 365 Enterprise E3",
    proposed: "Web-app-only review pending",
    change: "Downgrade candidate",
    confidence: "Medium",
    why: "The synthetic profile shows browser-first work, but desktop need and shared-device use remain unknown. The prototype avoids a final downgrade until those requirements are confirmed.",
    evidence: [
      "Observed: browser activity is reported for this synthetic profile.",
      "Unknown: desktop application need was not recorded.",
      "Unknown: required Teams or Phone capabilities were not recorded."
    ],
    questions: ["Does this role require desktop Office applications?", "Are Teams or Phone capabilities required?"]
  },
  {
    key: "SYN-003",
    label: "Sensitive-data reviewer",
    current: "Microsoft 365 Business Premium",
    proposed: "Controls-based review",
    change: "Retain pending security review",
    confidence: "Low",
    why: "The synthetic role handles sensitive data, but usage does not prove which identity, information protection, or compliance controls are required. The prototype keeps the current assignment under review.",
    evidence: [
      "Client-stated: the role handles sensitive information.",
      "Inferred: additional controls may be required.",
      "Unknown: deployed policy configuration is not represented."
    ],
    questions: ["Which identity controls are mandatory?", "Which information protection or retention controls are mandatory?"]
  },
  {
    key: "SYN-004",
    label: "Lifecycle exception",
    current: "Microsoft 365 Enterprise E3",
    proposed: "Reclaim review",
    change: "Reclaim review",
    confidence: "Low",
    why: "The synthetic account is marked inactive. This prototype routes it to lifecycle review rather than deprovisioning or changing a live tenant.",
    evidence: [
      "Observed: the synthetic lifecycle status is inactive.",
      "Unknown: HR leave or legal retention status was not supplied.",
      "Rule: lifecycle exceptions require review before scoring."
    ],
    questions: ["Is this a temporary leave or permanent departure?", "Are any retention or legal-hold requirements active?"]
  }
];

const batchList = document.querySelector("#batch-list");
const batchFilter = document.querySelector("#batch-filter");
const batchSummary = document.querySelector("#batch-summary");
const emptyState = document.querySelector("#empty-state");
const recommendation = document.querySelector("#recommendation");
const form = document.querySelector("#decision-form");
const formError = document.querySelector("#form-error");
const note = document.querySelector("#decision-note");
const noteRequired = document.querySelector("#note-required");
const success = document.querySelector("#save-success");
const cancelDialog = document.querySelector("#cancel-dialog");
let selectedUser = null;
let returnFocus = null;

function renderList() {
  const query = batchFilter.value.trim().toLowerCase();
  const matches = users.filter((user) =>
    `${user.key} ${user.label} ${user.change}`.toLowerCase().includes(query)
  );
  batchSummary.textContent = `${matches.length} of ${users.length} synthetic users`;
  batchList.replaceChildren();

  matches.forEach((user) => {
    const item = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.className = "batch-user";
    button.dataset.key = user.key;
    button.setAttribute("aria-current", String(selectedUser?.key === user.key));
    button.innerHTML = `<strong>${user.key} — ${user.label}</strong><small>${user.change}</small>`;
    button.addEventListener("click", () => selectUser(user));
    item.append(button);
    batchList.append(item);
  });
}

function selectUser(user) {
  selectedUser = user;
  emptyState.hidden = true;
  recommendation.hidden = false;
  success.hidden = true;
  form.hidden = false;
  form.reset();
  formError.hidden = true;
  document.querySelector("#sample-key").textContent = user.key;
  document.querySelector("#current-license").textContent = user.current;
  document.querySelector("#proposed-license").textContent = user.proposed;
  document.querySelector("#change-type").textContent = user.change;
  document.querySelector("#confidence").textContent = `${user.confidence} confidence`;
  document.querySelector("#why-text").textContent = user.why;

  const evidenceList = document.querySelector("#evidence-list");
  evidenceList.replaceChildren(...user.evidence.map((text) => {
    const item = document.createElement("li");
    item.textContent = text;
    return item;
  }));

  const questionsList = document.querySelector("#questions-list");
  questionsList.replaceChildren(...user.questions.map((text) => {
    const item = document.createElement("li");
    item.textContent = text;
    return item;
  }));

  updateRequiredLabel();
  renderList();
  document.querySelector("#recommendation-heading").focus?.();
  document.querySelector(".step-nav li:nth-child(2)").setAttribute("aria-current", "step");
  document.querySelector(".step-nav li:nth-child(1)").removeAttribute("aria-current");
}

function updateRequiredLabel() {
  const decision = form.querySelector('input[name="decision"]:checked')?.value;
  const required = decision === "Reject" || decision === "Needs info";
  noteRequired.textContent = required ? "(required)" : "(optional)";
  note.setAttribute("aria-describedby", "decision-help");
  note.toggleAttribute("aria-invalid", false);
}

function clearSelection() {
  selectedUser = null;
  recommendation.hidden = true;
  emptyState.hidden = false;
  form.reset();
  formError.hidden = true;
  success.hidden = true;
  renderList();
  batchFilter.focus();
  document.querySelector(".step-nav li:nth-child(1)").setAttribute("aria-current", "step");
  document.querySelectorAll(".step-nav li").forEach((item, index) => {
    if (index !== 0) item.removeAttribute("aria-current");
  });
}

batchFilter.addEventListener("input", renderList);
form.addEventListener("change", updateRequiredLabel);

form.addEventListener("submit", (event) => {
  event.preventEvent?.();
  event.preventDefault();
  const decision = form.querySelector('input[name="decision"]:checked');

  if (!decision) {
    formError.textContent = "Choose Confirm, Reject, or Needs info before saving.";
    formError.hidden = false;
    form.querySelector('input[name="decision"]').focus();
    return;
  }

  if ((decision.value === "Reject" || decision.value === "Needs info") && !note.value.trim()) {
    formError.textContent = "Add a decision note for Reject or Needs info.";
    formError.hidden = false;
    note.setAttribute("aria-invalid", "true");
    note.focus();
    return;
  }

  formError.hidden = true;
  const isMockError = document.body.dataset.mockError === "true";
  if (isMockError) {
    formError.textContent = "Mock save failed. No decision was recorded. Try again or cancel.";
    formError.hidden = false;
    document.body.dataset.mockError = "false";
    return;
  }

  form.hidden = true;
  success.hidden = false;
  document.querySelector("#save-success strong").focus?.();
});

document.querySelector("#mock-error-button").addEventListener("click", () => {
  document.body.dataset.mockError = "true";
  formError.textContent = "Mock error armed. Save a decision to see the error state.";
  formError.hidden = false;
});

document.querySelector("#cancel-button").addEventListener("click", () => {
  returnFocus = document.activeElement;
  cancelDialog.hidden = false;
  document.querySelector("#keep-reviewing").focus();
});

document.querySelector("#keep-reviewing").addEventListener("click", () => {
  cancelDialog.hidden = true;
  returnFocus?.focus();
});

document.querySelector("#confirm-cancel").addEventListener("click", () => {
  cancelDialog.hidden = true;
  clearSelection();
});

document.querySelector("#return-button").addEventListener("click", clearSelection);

renderList();
