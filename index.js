let numberBank = [];
let oddNumbers = [];
let evenNumbers = [];
let sortOrder = "asc";

function addNumber(num) {
  numberBank.push(num);
  render();
}

function addMultipleNumbers(rawString) {
  const parts = rawString.split(",");
  for (let i = 0; i < parts.length; i++) {
    const num = Number(parts[i].trim());
    if (!isNaN(num)) {
      numberBank.push(num);
    }
  }
  render();
}

function sortOne() {
  const countInput = document.querySelector("#sortCountInput");
  let count = 1;

  if (countInput && countInput.value !== "") {
    count = Number(countInput.value);
    if (count < 1) count = 1;
  }

  for (let i = 0; i < count; i++) {
    if (numberBank.length === 0) break;

    const first = numberBank.shift();

    if (first % 2 === 0) {
      evenNumbers.push(first);
    } else {
      oddNumbers.push(first);
    }
  }

  sortCategories();
  render();
}

function sortAll() {
  while (numberBank.length > 0) {
    const first = numberBank.shift();
    if (first % 2 === 0) {
      evenNumbers.push(first);
    } else {
      oddNumbers.push(first);
    }
  }

  sortCategories();
  render();
}

function sortCategories() {
  if (sortOrder === "asc") {
    oddNumbers.sort(function (a, b) {
      return a - b;
    });
    evenNumbers.sort(function (a, b) {
      return a - b;
    });
  } else {
    oddNumbers.sort(function (a, b) {
      return b - a;
    });
    evenNumbers.sort(function (a, b) {
      return b - a;
    });
  }
}

function FormComponent() {
  const div = document.createElement("div");

  const input = document.createElement("input");
  input.type = "text";
  input.id = "numberInput";
  input.placeholder = "Enter number(s)";

  const addBtn = document.createElement("button");
  addBtn.textContent = "Add Number(s)";
  addBtn.addEventListener("click", function () {
    const raw = input.value;

    if (raw.includes(",")) {
      addMultipleNumbers(raw);
    } else {
      const num = Number(raw);
      if (!isNaN(num)) {
        addNumber(num);
      }
    }

    input.value = "";
  });

  const randomBtn = document.createElement("button");
  randomBtn.textContent = "Add Random";
  randomBtn.addEventListener("click", function () {
    const random = Math.floor(Math.random() * 100);
    addNumber(random);
  });

  const sortOneBtn = document.createElement("button");
  sortOneBtn.textContent = "Sort N";
  sortOneBtn.addEventListener("click", sortOne);

  const sortAllBtn = document.createElement("button");
  sortAllBtn.textContent = "Sort All";
  sortAllBtn.addEventListener("click", sortAll);

  const sortCountInput = document.createElement("input");
  sortCountInput.type = "number";
  sortCountInput.min = "1";
  sortCountInput.placeholder = "N";
  sortCountInput.id = "sortCountInput";

  const orderSelect = document.createElement("select");
  orderSelect.id = "orderSelect";

  const ascOption = document.createElement("option");
  ascOption.value = "asc";
  ascOption.textContent = "Ascending";

  const descOption = document.createElement("option");
  descOption.value = "desc";
  descOption.textContent = "Descending";

  orderSelect.append(ascOption, descOption);

  orderSelect.addEventListener("change", function () {
    sortOrder = orderSelect.value;
    sortCategories();
    render();
  });

  const clearBtn = document.createElement("button");
  clearBtn.textContent = "Clear All";
  clearBtn.addEventListener("click", function () {
    numberBank = [];
    oddNumbers = [];
    evenNumbers = [];
    render();
  });

  div.append(
    input,
    addBtn,
    randomBtn,
    sortOneBtn,
    sortAllBtn,
    sortCountInput,
    orderSelect,
    clearBtn,
  );

  return div;
}

function NumberBankComponent() {
  const div = document.createElement("div");

  const title = document.createElement("h2");
  title.textContent = "Number Bank";

  const list = document.createElement("p");
  if (numberBank.length === 0) {
    list.textContent = "(empty)";
  } else {
    list.textContent = numberBank.join(", ");
  }

  div.append(title, list);
  return div;
}

function OddComponent() {
  const div = document.createElement("div");

  const title = document.createElement("h2");
  title.textContent = "Odd Numbers";

  const list = document.createElement("p");
  if (oddNumbers.length === 0) {
    list.textContent = "(empty)";
  } else {
    list.textContent = oddNumbers.join(", ");
  }

  div.append(title, list);
  return div;
}

function EvenComponent() {
  const div = document.createElement("div");

  const title = document.createElement("h2");
  title.textContent = "Even Numbers";

  const list = document.createElement("p");
  if (evenNumbers.length === 0) {
    list.textContent = "(empty)";
  } else {
    list.textContent = evenNumbers.join(", ");
  }

  div.append(title, list);
  return div;
}

function render() {
  const root = document.querySelector("#app");

  const container = document.createElement("div");

  const title = document.createElement("h1");
  title.textContent = "Number Sorting App";

  container.append(
    title,
    FormComponent(),
    NumberBankComponent(),
    OddComponent(),
    EvenComponent(),
  );

  root.replaceChildren(container);
}

render();
