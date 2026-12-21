(() => {
  const MONTHS = [
    "Tháng 1", "Tháng 2", "Tháng 3", "Tháng 4",
    "Tháng 5", "Tháng 6", "Tháng 7", "Tháng 8",
    "Tháng 9", "Tháng 10", "Tháng 11", "Tháng 12"
  ];

  const WEEKDAYS = [
    "Chủ nhật", "Thứ hai", "Thứ ba", "Thứ tư",
    "Thứ năm", "Thứ sáu", "Thứ bảy"
  ];

  const form = document.getElementById("date-form");
  const dayInput = document.getElementById("day");
  const monthInput = document.getElementById("month");
  const yearInput = document.getElementById("year");

  const yearEl = document.getElementById("cal-year");
  const monthEl = document.getElementById("cal-month");
  const dayEl = document.getElementById("cal-day");
  const weekdayEl = document.getElementById("cal-weekday");
  const errorEl = document.getElementById("cal-error");
  const greetingEl = document.getElementById("greeting");

  function getGreeting(hour) {
    if (hour < 12) {
      return "Chào buổi sáng!";
    }
    if (hour < 18) {
      return "Chào buổi chiều!";
    }
    return "Chào buổi tối!";
  }

  function createExactDate(year, month, day) {
    if (
      !Number.isInteger(year) ||
      !Number.isInteger(month) ||
      !Number.isInteger(day) ||
      year < 1 ||
      year > 9999 ||
      month < 1 ||
      month > 12 ||
      day < 1 ||
      day > 31
    ) {
      return null;
    }

    const date = new Date(0);
    date.setFullYear(year, month - 1, day);
    date.setHours(0, 0, 0, 0);

    if (
      date.getFullYear() !== year ||
      date.getMonth() !== month - 1 ||
      date.getDate() !== day
    ) {
      return null;
    }

    return date;
  }

  function showError(message) {
    yearEl.hidden = true;
    monthEl.hidden = true;
    dayEl.hidden = true;
    weekdayEl.hidden = true;
    errorEl.textContent = message;
    errorEl.hidden = false;
  }

  function renderCalendar() {
    const rawDay = dayInput.value.trim();
    const rawMonth = monthInput.value.trim();
    const rawYear = yearInput.value.trim();

    if (!rawDay || !rawMonth || !rawYear) {
      showError("Vui lòng nhập đầy đủ Ngày, Tháng và Năm.");
      return;
    }

    const day = Number(rawDay);
    const month = Number(rawMonth);
    const year = Number(rawYear);
    const date = createExactDate(year, month, day);

    if (!date) {
      showError("Ngày không hợp lệ! Vui lòng kiểm tra lại.");
      return;
    }

    errorEl.hidden = true;
    yearEl.hidden = false;
    monthEl.hidden = false;
    dayEl.hidden = false;
    weekdayEl.hidden = false;

    yearEl.textContent = String(year);
    monthEl.textContent = MONTHS[date.getMonth()];
    dayEl.textContent = String(day);
    weekdayEl.textContent = WEEKDAYS[date.getDay()];
    greetingEl.textContent = getGreeting(new Date().getHours());
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    renderCalendar();
  });

  renderCalendar();
})();
