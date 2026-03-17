const budgetData = {
  generalSavings: 14850,
  savingsFunds: [
    { name: "Emergency Fund", amount: 6200, note: "3 months expenses" },
    { name: "Travel Fund", amount: 1800, note: "Summer trip" },
    { name: "Car Fund", amount: 2450, note: "Maintenance + upgrade" },
    { name: "Home Fund", amount: 4400, note: "Repairs & furniture" },
  ],
  weeklySpending: [
    { name: "Groceries", amount: 145 },
    { name: "Transport", amount: 58 },
    { name: "Dining", amount: 64 },
    { name: "Entertainment", amount: 37 },
  ],
  needs: [
    { name: "Rent", amount: 420 },
    { name: "Utilities", amount: 95 },
    { name: "Internet", amount: 22 },
    { name: "Phone", amount: 18 },
  ],
};

const formatCurrency = (value) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(value);

const setSummary = () => {
  const weeklyTotal = budgetData.weeklySpending.reduce((sum, item) => sum + item.amount, 0);
  const needsTotal = budgetData.needs.reduce((sum, item) => sum + item.amount, 0);

  document.getElementById("generalSavings").textContent = formatCurrency(budgetData.generalSavings);
  document.getElementById("weeklySpendingTotal").textContent = formatCurrency(weeklyTotal);
  document.getElementById("needsTotal").textContent = formatCurrency(needsTotal);
};

const numberFromInput = (value) => {
  const parsed = Number.parseFloat(value);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
};

const renderEditableItems = (targetId, items, badgeLabel) => {
  const target = document.getElementById(targetId);
  target.innerHTML = "";

  items.forEach((item, index) => {
    const card = document.createElement("article");
    card.className = "item";
    card.innerHTML = `
      <h3>${item.name}</h3>
      <label>
        <span class="sr-only">${item.name} amount</span>
        <input type="number" min="0" step="0.01" value="${item.amount}" data-index="${index}" />
      </label>
      ${item.note ? `<span class="badge">${item.note}</span>` : `<span class="badge">${badgeLabel}</span>`}
    `;

    const input = card.querySelector("input");
    input.addEventListener("input", (event) => {
      items[index].amount = numberFromInput(event.target.value);
      setSummary();
    });

    target.appendChild(card);
  });
};

const initializeBudgetUI = () => {
  const generalSavingsInput = document.getElementById("generalSavingsInput");
  generalSavingsInput.value = budgetData.generalSavings;
  generalSavingsInput.addEventListener("input", (event) => {
    budgetData.generalSavings = numberFromInput(event.target.value);
    setSummary();
  });

  setSummary();
  renderEditableItems("savingsFunds", budgetData.savingsFunds, "Savings");
  renderEditableItems("weeklySpending", budgetData.weeklySpending, "Weekly");
  renderEditableItems("needs", budgetData.needs, "Essential");
};

initializeBudgetUI();
