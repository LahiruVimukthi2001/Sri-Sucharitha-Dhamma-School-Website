let currentLang = "si";
const langBtn = document.getElementById("langBtn");
const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

function setLanguage(lang){
  currentLang = lang;
  document.documentElement.lang = lang === "si" ? "si" : "en";
  document.querySelectorAll("[data-si][data-en]").forEach(el=>{
    el.textContent = lang === "si" ? el.dataset.si : el.dataset.en;
  });
  langBtn.textContent = lang === "si" ? "English" : "සිංහල";
  document.title = lang === "si"
    ? "ශ්‍රී සුචරිත දහම් පාසල | මාවත්ගම"
    : "Sri Sucharitha Dhamma School | Mawathagama";
  localStorage.setItem("dhammaLang", lang);
}
langBtn.addEventListener("click",()=>setLanguage(currentLang === "si" ? "en" : "si"));
menuBtn.addEventListener("click",()=>navLinks.classList.toggle("open"));
document.querySelectorAll(".nav-links a").forEach(a=>a.addEventListener("click",()=>navLinks.classList.remove("open")));
document.getElementById("year").textContent = new Date().getFullYear();
setLanguage(localStorage.getItem("dhammaLang") || "si");
