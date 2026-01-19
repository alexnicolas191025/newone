import { shopInfo, fetchMenu } from './data.js';

document.addEventListener("DOMContentLoaded", async () => {
  const title = shopInfo?.name ?? "Business Name";
  const description = shopInfo?.details?.description ?? "No description available";

  document.getElementById("logo")?.textContent = title;
  document.getElementById("text")?.textContent = description;

  await loadMenu();
});

async function loadMenu() {
  const menu = await fetchMenu();
  const list = document.getElementById("menu");

  menu.forEach(item => {
    const li = document.createElement("li"); // ✅ FIXED
    li.textContent = item;
    list.appendChild(li);
  });
}
