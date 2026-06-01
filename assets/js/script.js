
function toggleTheme(){
  const html=document.documentElement;
  html.dataset.theme = html.dataset.theme === "light" ? "dark" : "light";
}

const skills = document.querySelectorAll(".skill-fill");
skills.forEach(s=>{
  let val=s.dataset.val;
  s.style.width=val+"%";
});
