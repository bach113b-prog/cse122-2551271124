(() => {
  const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@(?:[a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}$/;

  const form = document.getElementById("register-form");
  const fullNameInput = document.getElementById("full-name");
  const emailInput = document.getElementById("email");
  const passwordInput = document.getElementById("password");
  const confirmInput = document.getElementById("confirm-password");
  const statusEl = document.getElementById("form-status");

  let hasSubmitted = false;

  function validateFullName() {
    const value = fullNameInput.value.trim();
    if (!value) {
      return "Họ và tên không được để trống.";
    }
    return "";
  }

  function validateEmail() {
    const value = emailInput.value.trim();
    if (!value) {
      return "Vui lòng nhập email.";
    }
    const localPart = value.split("@")[0];
    if (!EMAIL_REGEX.test(value) || localPart.includes("..")) {
      return "Email không hợp lệ (ví dụ: an.nv@gmail.com).";
    }
    return "";
  }

  function validatePassword() {
    const value = passwordInput.value;
    if (!value) {
      return "Vui lòng nhập mật khẩu.";
    }
    if (value.trim().length < 6) {
      return "Mật khẩu phải có ít nhất 6 ký tự (không chỉ khoảng trắng).";
    }
    return "";
  }

  function validateConfirmPassword() {
    const value = confirmInput.value;
    if (!value) {
      return "Vui lòng xác nhận mật khẩu.";
    }
    if (value !== passwordInput.value) {
      return "Mật khẩu xác nhận không khớp.";
    }
    return "";
  }

  const FIELD_CHECKS = [
    { input: fullNameInput, feedbackId: "full-name-feedback", check: validateFullName },
    { input: emailInput, feedbackId: "email-feedback", check: validateEmail },
    { input: passwordInput, feedbackId: "password-feedback", check: validatePassword },
    { input: confirmInput, feedbackId: "confirm-password-feedback", check: validateConfirmPassword }
  ];

  function applyFieldResult({ input, feedbackId, check }) {
    const message = check();
    const feedbackEl = document.getElementById(feedbackId);
    const isValid = message === "";

    input.classList.toggle("is-valid", isValid);
    input.classList.toggle("is-error", !isValid);
    input.setAttribute("aria-invalid", String(!isValid));

    feedbackEl.classList.toggle("is-valid", isValid);
    feedbackEl.textContent = isValid ? "✓ Hợp lệ" : `✗ ${message}`;
    return isValid;
  }

  function validateAll() {
    let allValid = true;
    FIELD_CHECKS.forEach((field) => {
      if (!applyFieldResult(field)) {
        allValid = false;
      }
    });
    return allValid;
  }

  FIELD_CHECKS.forEach((field) => {
    field.input.addEventListener("input", () => {
      if (!hasSubmitted) {
        return;
      }
      applyFieldResult(field);
      if (field.input === passwordInput) {
        applyFieldResult(FIELD_CHECKS[3]);
      }
      statusEl.textContent = "";
      statusEl.classList.remove("is-error");
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    hasSubmitted = true;

    const isFormValid = validateAll();
    if (!isFormValid) {
      statusEl.classList.add("is-error");
      statusEl.textContent = "Vui lòng kiểm tra và sửa các ô chưa hợp lệ.";
      const firstInvalid = FIELD_CHECKS.find(
        (field) => field.input.getAttribute("aria-invalid") === "true"
      );
      if (firstInvalid) {
        firstInvalid.input.focus();
      }
      return;
    }

    statusEl.classList.remove("is-error");
    statusEl.textContent = "✓ Đăng ký hợp lệ!";
  });
})();
