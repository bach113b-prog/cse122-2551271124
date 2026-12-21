(() => {
  const KEYS = [
    { label: "C", type: "clear", aria: "Xoá hết" },
    { label: "()", type: "op", aria: "Ngoặc đơn" },
    { label: "%", type: "op", aria: "Phần trăm" },
    { label: "÷", type: "op", aria: "Chia" },
    { label: "7", type: "num" },
    { label: "8", type: "num" },
    { label: "9", type: "num" },
    { label: "×", type: "op", aria: "Nhân" },
    { label: "4", type: "num" },
    { label: "5", type: "num" },
    { label: "6", type: "num" },
    { label: "−", type: "op", aria: "Trừ" },
    { label: "1", type: "num" },
    { label: "2", type: "num" },
    { label: "3", type: "num" },
    { label: "+", type: "op", aria: "Cộng" },
    { label: "0", type: "num", wide: true },
    { label: ".", type: "num", aria: "Dấu chấm thập phân" },
    { label: "=", type: "equals", aria: "Tính kết quả" }
  ];

  const BINARY_OPS = new Set(["+", "−", "×", "÷"]);
  const PRECEDENCE = { "+": 1, "−": 1, "×": 2, "÷": 2 };

  const expressionEl = document.getElementById("expression");
  const resultEl = document.getElementById("result");
  const keypadEl = document.getElementById("keypad");

  let expression = "";
  let displayResult = "0";
  let justEvaluated = false;
  let hasError = false;

  function formatExpression(raw) {
    return raw.replace(/([+−×÷])/g, " $1 ").replace(/\s+/g, " ").trim();
  }

  function updateScreen() {
    expressionEl.textContent = formatExpression(expression);
    resultEl.textContent = displayResult;
  }

  function getLastNumberSegment(raw) {
    const parts = raw.split(/[+−×÷()]/);
    return parts[parts.length - 1];
  }

  function countUnclosedParens(raw) {
    let balance = 0;
    for (const ch of raw) {
      if (ch === "(") {
        balance += 1;
      } else if (ch === ")") {
        balance -= 1;
      }
    }
    return balance;
  }

  function tokenize(raw) {
    const tokens = [];
    let i = 0;

    while (i < raw.length) {
      const ch = raw[i];
      if (ch === " ") {
        i += 1;
        continue;
      }

      if ((ch >= "0" && ch <= "9") || ch === ".") {
        let numStr = "";
        let dotCount = 0;
        while (i < raw.length && ((raw[i] >= "0" && raw[i] <= "9") || raw[i] === ".")) {
          if (raw[i] === ".") {
            dotCount += 1;
            if (dotCount > 1) {
              throw new Error("Số thập phân không hợp lệ");
            }
          }
          numStr += raw[i];
          i += 1;
        }
        if (numStr === ".") {
          throw new Error("Biểu thức không hợp lệ");
        }
        tokens.push({ type: "number", value: Number(numStr) });
        continue;
      }

      if (ch === "%") {
        tokens.push({ type: "percent" });
        i += 1;
        continue;
      }

      if (ch === "(" || ch === ")") {
        tokens.push({ type: "paren", value: ch });
        i += 1;
        continue;
      }

      if (BINARY_OPS.has(ch)) {
        tokens.push({ type: "op", value: ch });
        i += 1;
        continue;
      }

      throw new Error("Ký tự không hợp lệ");
    }

    return tokens;
  }

  function insertImplicitMultiply(tokens) {
    const expanded = [];

    for (const token of tokens) {
      const prev = expanded[expanded.length - 1];
      const prevEndsValue =
        prev &&
        (prev.type === "number" ||
          prev.type === "percent" ||
          (prev.type === "paren" && prev.value === ")"));
      const currStartsValue =
        token.type === "number" ||
        (token.type === "paren" && token.value === "(");

      if (prevEndsValue && currStartsValue) {
        expanded.push({ type: "op", value: "×" });
      }
      expanded.push(token);
    }

    return expanded;
  }

  function evaluateTokens(rawTokens) {
    const tokens = insertImplicitMultiply(rawTokens);
    const values = [];
    const ops = [];

    function applyOperator(op) {
      if (op === "u−") {
        if (values.length < 1) {
          throw new Error("Thiếu toán hạng");
        }
        values.push(-values.pop());
        return;
      }

      if (values.length < 2) {
        throw new Error("Thiếu toán hạng");
      }

      const right = values.pop();
      const left = values.pop();

      if (op === "+") {
        values.push(left + right);
      } else if (op === "−") {
        values.push(left - right);
      } else if (op === "×") {
        values.push(left * right);
      } else if (op === "÷") {
        if (right === 0) {
          const divError = new Error("Không chia cho 0");
          divError.code = "DIV_ZERO";
          throw divError;
        }
        values.push(left / right);
      }
    }

    let expectValue = true;

    for (const token of tokens) {
      if (token.type === "number") {
        values.push(token.value);
        expectValue = false;
      } else if (token.type === "percent") {
        if (expectValue || values.length < 1) {
          throw new Error("Phần trăm không hợp lệ");
        }
        values.push(values.pop() / 100);
        expectValue = false;
      } else if (token.type === "paren" && token.value === "(") {
        ops.push("(");
        expectValue = true;
      } else if (token.type === "paren" && token.value === ")") {
        if (expectValue) {
          throw new Error("Ngoặc rỗng");
        }
        while (ops.length && ops[ops.length - 1] !== "(") {
          applyOperator(ops.pop());
        }
        if (!ops.length) {
          throw new Error("Thiếu ngoặc mở");
        }
        ops.pop();
        expectValue = false;
      } else if (token.type === "op") {
        if (expectValue && token.value === "−") {
          ops.push("u−");
          expectValue = true;
        } else if (expectValue && token.value === "+") {
          expectValue = true;
        } else if (expectValue) {
          throw new Error("Toán tử không hợp lệ");
        } else {
          while (
            ops.length &&
            ops[ops.length - 1] !== "(" &&
            (ops[ops.length - 1] === "u−" ||
              PRECEDENCE[ops[ops.length - 1]] >= PRECEDENCE[token.value])
          ) {
            applyOperator(ops.pop());
          }
          ops.push(token.value);
          expectValue = true;
        }
      }
    }

    if (expectValue) {
      throw new Error("Biểu thức chưa hoàn chỉnh");
    }

    while (ops.length) {
      const top = ops.pop();
      if (top === "(") {
        throw new Error("Thiếu ngoặc đóng");
      }
      applyOperator(top);
    }

    if (values.length !== 1 || !Number.isFinite(values[0])) {
      throw new Error("Kết quả không hợp lệ");
    }

    return values[0];
  }

  function formatResult(num) {
    const cleaned = Number(num.toPrecision(12));
    if (Object.is(cleaned, -0)) {
      return "0";
    }
    return String(cleaned);
  }

  function handleClear() {
    expression = "";
    displayResult = "0";
    justEvaluated = false;
    hasError = false;
    updateScreen();
  }

  function handleParen() {
    if (hasError) {
      handleClear();
    }
    if (justEvaluated) {
      expression = "";
      justEvaluated = false;
    }

    const last = expression.slice(-1);
    const openBalance = countUnclosedParens(expression);
    const canClose =
      openBalance > 0 &&
      last !== "" &&
      ((last >= "0" && last <= "9") || last === ")" || last === "%" || last === ".");

    expression += canClose ? ")" : "(";
    displayResult = formatExpression(expression) || "0";
    updateScreen();
  }

  function handlePercent() {
    if (hasError) {
      return;
    }
    if (justEvaluated) {
      expression = displayResult;
      justEvaluated = false;
    }

    const last = expression.slice(-1);
    if (last && ((last >= "0" && last <= "9") || last === ")")) {
      expression += "%";
      displayResult = formatExpression(expression);
      updateScreen();
    }
  }

  function handleOperator(op) {
    if (hasError) {
      return;
    }
    if (justEvaluated) {
      expression = displayResult;
      justEvaluated = false;
    }

    const last = expression.slice(-1);
    if (expression === "") {
      if (op === "−") {
        expression = "−";
      } else {
        return;
      }
    } else if (BINARY_OPS.has(last)) {
      expression = expression.slice(0, -1) + op;
    } else if (last === "(" && op !== "−") {
      return;
    } else {
      expression += op;
    }

    displayResult = formatExpression(expression) || "0";
    updateScreen();
  }

  function handleNumber(ch) {
    if (hasError || justEvaluated) {
      expression = "";
      justEvaluated = false;
      hasError = false;
    }

    if (ch === ".") {
      const currentSegment = getLastNumberSegment(expression);
      if (currentSegment.includes(".")) {
        return;
      }
      if (currentSegment === "") {
        expression += "0";
      }
    }

    expression += ch;
    displayResult = formatExpression(expression);
    updateScreen();
  }

  function handleEquals() {
    if (!expression || hasError) {
      return;
    }

    const openBalance = countUnclosedParens(expression);
    const exprToEval = openBalance > 0 ? expression + ")".repeat(openBalance) : expression;

    try {
      const tokens = tokenize(exprToEval);
      const value = evaluateTokens(tokens);
      expression = exprToEval;
      displayResult = formatResult(value);
      justEvaluated = true;
      hasError = false;
    } catch (error) {
      displayResult = error.code === "DIV_ZERO" ? "Không chia cho 0" : "Lỗi";
      justEvaluated = false;
      hasError = true;
    }

    updateScreen();
  }

  function handleBackspace() {
    if (hasError) {
      handleClear();
      return;
    }
    if (justEvaluated) {
      expression = "";
      displayResult = "0";
      justEvaluated = false;
      updateScreen();
      return;
    }
    expression = expression.slice(0, -1);
    displayResult = formatExpression(expression) || "0";
    updateScreen();
  }

  function pressKey(label) {
    if (label === "C") {
      handleClear();
    } else if (label === "=") {
      handleEquals();
    } else if (label === "()") {
      handleParen();
    } else if (label === "%") {
      handlePercent();
    } else if (BINARY_OPS.has(label)) {
      handleOperator(label);
    } else {
      handleNumber(label);
    }
  }

  KEYS.forEach(({ label, type, wide, aria }) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = label === "()" ? "( )" : label;
    button.className = "calc-btn";

    if (type === "op") {
      button.classList.add("calc-btn--op");
    } else if (type === "equals") {
      button.classList.add("calc-btn--equals");
    } else if (type === "clear") {
      button.classList.add("calc-btn--clear");
    }

    if (wide) {
      button.classList.add("calc-btn--zero");
    }

    if (aria) {
      button.setAttribute("aria-label", aria);
    }

    button.addEventListener("click", () => pressKey(label));
    keypadEl.append(button);
  });

  document.addEventListener("keydown", (event) => {
    const { key } = event;
    if ((key >= "0" && key <= "9") || key === ".") {
      pressKey(key);
    } else if (key === "+") {
      pressKey("+");
    } else if (key === "-") {
      pressKey("−");
    } else if (key === "*") {
      pressKey("×");
    } else if (key === "/") {
      event.preventDefault();
      pressKey("÷");
    } else if (key === "%") {
      pressKey("%");
    } else if (key === "(" || key === ")") {
      handleDirectParen(key);
    } else if (key === "Enter" || key === "=") {
      event.preventDefault();
      pressKey("=");
    } else if (key === "Backspace") {
      handleBackspace();
    } else if (key === "Escape" || key.toLowerCase() === "c") {
      pressKey("C");
    }
  });

  function handleDirectParen(ch) {
    if (hasError) {
      handleClear();
    }
    if (justEvaluated) {
      expression = "";
      justEvaluated = false;
    }
    if (ch === ")" && countUnclosedParens(expression) <= 0) {
      return;
    }
    expression += ch;
    displayResult = formatExpression(expression) || "0";
    updateScreen();
  }

  updateScreen();
})();
