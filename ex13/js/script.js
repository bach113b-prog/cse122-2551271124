(() => {
  const digitsContainer = document.getElementById("clock-digits");
  const greetingEl = document.getElementById("greeting");

  function digitImagePath(digit) {
    return `images/0${digit}.gif`;
  }

  function createDigitImage(digit) {
    const img = document.createElement("img");
    img.src = digitImagePath(digit);
    img.alt = String(digit);
    img.width = 40;
    img.height = 52;
    return img;
  }

  function createSeparatorImage() {
    const img = document.createElement("img");
    img.src = "images/haicham.gif";
    img.alt = ":";
    img.className = "separator";
    img.width = 40;
    img.height = 52;
    return img;
  }

  function createTwoDigitPair(initialValue) {
    const tens = Math.floor(initialValue / 10);
    const units = initialValue % 10;
    return [createDigitImage(tens), createDigitImage(units)];
  }

  function updateTwoDigitPair(pair, value) {
    const tens = Math.floor(value / 10);
    const units = value % 10;
    const digits = [tens, units];

    digits.forEach((digit, index) => {
      const img = pair[index];
      const nextSrc = digitImagePath(digit);
      if (img.getAttribute("src") !== nextSrc) {
        img.src = nextSrc;
        img.alt = String(digit);
      }
    });
  }

  function getGreeting(hour) {
    if (hour < 12) {
      return "Chào buổi sáng";
    }
    if (hour < 18) {
      return "Chào buổi chiều";
    }
    return "Chào buổi tối";
  }

  const now = new Date();
  const hourPair = createTwoDigitPair(now.getHours());
  const minutePair = createTwoDigitPair(now.getMinutes());
  const secondPair = createTwoDigitPair(now.getSeconds());

  digitsContainer.append(
    ...hourPair,
    createSeparatorImage(),
    ...minutePair,
    createSeparatorImage(),
    ...secondPair
  );

  let lastGreeting = "";
  let lastMinute = -1;

  function tick() {
    const current = new Date();
    const hours = current.getHours();
    const minutes = current.getMinutes();
    const seconds = current.getSeconds();

    updateTwoDigitPair(hourPair, hours);
    updateTwoDigitPair(minutePair, minutes);
    updateTwoDigitPair(secondPair, seconds);

    if (minutes !== lastMinute) {
      lastMinute = minutes;
      const pad = (n) => String(n).padStart(2, "0");
      digitsContainer.setAttribute(
        "aria-label",
        `Đồng hồ hiện tại ${pad(hours)} giờ ${pad(minutes)} phút`
      );
    }

    const nextGreeting = getGreeting(hours);
    if (nextGreeting !== lastGreeting) {
      lastGreeting = nextGreeting;
      greetingEl.textContent = nextGreeting;
    }
  }

  tick();
  setInterval(tick, 1000);
})();
