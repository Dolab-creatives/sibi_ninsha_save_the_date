document.addEventListener("DOMContentLoaded", () => {
  const weddingDate = new Date(2026, 7, 2, 10, 0, 0);
  const audio = document.querySelector("#weddingAudio");
  const confettiLayer = document.querySelector("#confettiLayer");
  const heroImage = document.querySelector("#heroImage");
  const pageLoader = document.querySelector("#pageLoader");
  const fields = {
    days: document.querySelector("#days"),
    hours: document.querySelector("#hours"),
    minutes: document.querySelector("#minutes"),
    seconds: document.querySelector("#seconds"),
  };

  function pad(value) {
    return String(value).padStart(2, "0");
  }

  function updateCountdown() {
    if (!fields.days || !fields.hours || !fields.minutes || !fields.seconds) {
      return;
    }

    const now = new Date();
    const remaining = Math.max(weddingDate.getTime() - now.getTime(), 0);

    const days = Math.floor(remaining / 86400000);
    const hours = Math.floor((remaining % 86400000) / 3600000);
    const minutes = Math.floor((remaining % 3600000) / 60000);
    const seconds = Math.floor((remaining % 60000) / 1000);

    fields.days.textContent = pad(days);
    fields.hours.textContent = pad(hours);
    fields.minutes.textContent = pad(minutes);
    fields.seconds.textContent = pad(seconds);
  }

  function downloadCalendarInvite() {
    const details = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "CALSCALE:GREGORIAN",
      "METHOD:PUBLISH",
      "PRODID:-//Sibi and Ninsha//Save the Date//EN",
      "BEGIN:VEVENT",
      "UID:sibi-ninsha-wedding-20260802@example.com",
      "DTSTAMP:20260730T000000Z",
      "DTSTART:20260802T043000Z",
      "DTEND:20260802T083000Z",
      "SUMMARY:Sibi Sheril and Ninsha Wedding",
      "LOCATION:P V R Metro Grand Convention Center",
      "DESCRIPTION:Save the date for the wedding celebration of Sibi Sheril and Ninsha.",
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");

    const file = new Blob([details], { type: "text/calendar;charset=utf-8" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(file);
    link.download = "sibi-ninsha-save-the-date.ics";
    document.body.append(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(link.href);
  }

  function hideLoader() {
    pageLoader?.classList.add("is-hidden");
  }

  function finishLoading() {
    hideLoader();
    launchConfetti();
    playWeddingAudio();
  }

  function launchConfetti() {
    if (!confettiLayer || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const colors = ["#c99b4d", "#fff4cf", "#b86f6d", "#0c5b46", "#f7d9cc"];
    const topPieces = 150;
    const sidePieces = 70;

    for (let index = 0; index < topPieces; index += 1) {
      const piece = document.createElement("span");
      const size = Math.random() * 8 + 5;

      piece.className = "confetti-piece";
      piece.style.setProperty("--x", `${Math.random() * 100}vw`);
      piece.style.setProperty("--size", `${size}px`);
      piece.style.setProperty("--drift", `${Math.random() * 220 - 110}px`);
      piece.style.setProperty("--spin", `${Math.random() * 900 - 450}deg`);
      piece.style.setProperty("--delay", `${Math.random() * 0.55}s`);
      piece.style.setProperty("--duration", `${Math.random() * 2.1 + 3.2}s`);
      piece.style.setProperty("--confetti-color", colors[index % colors.length]);
      confettiLayer.append(piece);
    }

    for (let index = 0; index < sidePieces; index += 1) {
      const leftSide = index % 2 === 0;
      const piece = document.createElement("span");
      const size = Math.random() * 9 + 5;
      const startX = leftSide ? Math.random() * 14 : 86 + Math.random() * 14;
      const drift = leftSide ? Math.random() * 360 + 80 : -(Math.random() * 360 + 80);

      piece.className = "confetti-piece confetti-piece--side";
      piece.style.setProperty("--x", `${startX}vw`);
      piece.style.setProperty("--size", `${size}px`);
      piece.style.setProperty("--drift", `${drift}px`);
      piece.style.setProperty("--spin", `${Math.random() * 1080 - 540}deg`);
      piece.style.setProperty("--delay", `${Math.random() * 0.85}s`);
      piece.style.setProperty("--duration", `${Math.random() * 1.8 + 3.4}s`);
      piece.style.setProperty("--confetti-color", colors[index % colors.length]);
      confettiLayer.append(piece);
    }

    window.setTimeout(() => {
      confettiLayer.replaceChildren();
    }, 7200);
  }

  async function playWeddingAudio() {
    if (!audio) {
      return;
    }

    try {
      audio.loop = true;
      audio.volume = 0.55;
      await audio.play();
    } catch (error) {
      // Browsers can block unmuted autoplay until the first user interaction.
    }
  }

  document.addEventListener("click", (event) => {
    if (event.target.closest("#addReminder")) {
      downloadCalendarInvite();
    }
  });

  document.addEventListener(
    "pointerdown",
    () => {
      if (audio && audio.paused) {
        playWeddingAudio();
      }
    },
    { once: true }
  );
  audio?.addEventListener("ended", () => {
    audio.currentTime = 0;
    playWeddingAudio();
  });

  updateCountdown();
  setInterval(updateCountdown, 1000);

  if (!heroImage || heroImage.complete) {
    finishLoading();
  } else {
    heroImage.addEventListener(
      "load",
      () => {
        finishLoading();
      },
      { once: true }
    );
    heroImage.addEventListener(
      "error",
      () => {
        finishLoading();
      },
      { once: true }
    );
  }
});
