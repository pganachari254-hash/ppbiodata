function toggleMenu() {
  document.getElementById("navlinks").classList.toggle("open");
}
function closeMenu() {
  document.getElementById("navlinks").classList.remove("open");
}

// Scroll reveal animation
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting) {
      entry.target.classList.add("show");
      observer.unobserve(entry.target);
    }
  });
}, { threshold:0.12 });

document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

// Floating background particles
const particleArea = document.getElementById("particles");
for(let i=0;i<45;i++) {
  const p=document.createElement("span");
  p.className="particle";
  p.style.left=Math.random()*100+"%";
  p.style.animationDelay=Math.random()*9+"s";
  p.style.animationDuration=(6+Math.random()*8)+"s";
  particleArea.appendChild(p);
}
