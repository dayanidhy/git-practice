document.getElementById("swapBtn").addEventListener("mouseover", () => {
  const div = document.querySelector(".div");
  const items = div.children;

  if (items.length >= 2) {
    const second = items[1];
    div.insertBefore(second, items[0]);
  }
});
