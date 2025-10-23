const display = document.getElementById("display");

function appendChar(char) {
  if (display.value === "Error") display.value = "";
  display.value += char;
}

function clearDisplay() {
  display.value = "";
}

function deleteChar() {
  display.value = display.value.slice(0, -1);
}

function calculate() {
  try {
    let expression = display.value
      .replace(/÷/g, "/")
      .replace(/×/g, "*")
      .replace(/%/g, "/100");

    let result = eval(expression);

    if (!isFinite(result)) throw new Error("Invalid");
    display.value = Number(result.toFixed(10));
  } catch {
    display.value = "Error";
  }
}

// Keyboard support
document.addEventListener("keydown", (e) => {
  if ((e.key >= "0" && e.key <= "9") || "+-*/.%".includes(e.key)) {
    appendChar(e.key);
  } else if (e.key === "Enter") {
    e.preventDefault();
    calculate();
  } else if (e.key === "Backspace") {
    deleteChar();
  } else if (e.key === "Escape") {
    clearDisplay();
  }
});
