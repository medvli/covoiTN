
const themeButton = document.querySelector("#theme-toggle");

const savedTheme = localStorage.getItem("covoitTN_theme");

if (savedTheme === "dark") {
  document.body.classList.add("dark");
}

if (themeButton) {
  themeButton.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    const theme = document.body.classList.contains("dark")
      ? "dark"
      : "light";

    localStorage.setItem("covoitTN_theme", theme);
  });
}
