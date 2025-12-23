
  function updateBDTime() {
    const options = {
      timeZone: "Asia/Dhaka",
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true
    };

    const bdTime = new Intl.DateTimeFormat("en-US", options).format(new Date());

    document.getElementById("bd-datetime").innerHTML =
      `© ${new Date().getFullYear()} | Bangladesh Time: ${bdTime}`;
  }

  updateBDTime();
  setInterval(updateBDTime, 1000);

