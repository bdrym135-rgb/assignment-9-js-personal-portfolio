// ================================= dark and lite mode==========================================

const themeToggler = document.getElementById("theme-toggle-button");
const htmlElement = document.documentElement;
const savedTheme = localStorage.getItem("theme-mode");
if (savedTheme === "dark") {
  htmlElement.classList.add("dark");
} else if (savedTheme === "light") {
  htmlElement.classList.remove("dark");
}

function handleThemeToggle () {
  const isDark = htmlElement.classList.toggle("dark");
  localStorage.setItem("theme-mode", isDark ? "dark" : "light");
};

themeToggler?.addEventListener("click", handleThemeToggle);
// ======================sside bar=============================
const settingsicon =document.getElementById("settings-toggle")
 
const sidebar=document.getElementById("settings-sidebar")

const closesidebar= document.getElementById("close-settings")

const fonts=document.querySelectorAll(".font-option")

const body=document.body
const colorsthem=document.getElementById("theme-colors-grid")
const coloroption=document.querySelectorAll(".clor-option")
console.log(coloroption)
const htmlelement=document.documentElement

const restsetting=document.getElementById("reset-settings")
function opensidebar(){
sidebar.classList.remove("translate-x-full")
settingsicon.style.right="20rem"
}
function closeicon(){
sidebar.classList.add("translate-x-full")
settingsicon.style.right="0"

settingsicon
}
settingsicon.addEventListener("click",function(){

    opensidebar()
})

closesidebar.addEventListener("click",function(){

    closeicon()
})


function handelfontbutonclick(e){
 const button=e.target.closest('button')
 if(button!=null){
    const fontname=button.dataset.font
    body.classList.remove("font-alexandria","font-tajawal","font-cairo")
body.classList.add(`font-${fontname}`)
for(let i=0;i<fonts.length;i++){
    fonts[i].classList.remove("active","border-primary","bg-slate-50","dark:border-slate-800")
    fonts[i].classList.add("border-slate-200","dark:border-slate-700")
}
button.classList.remove("border-slate-200","dark:border-slate-700")
button.classList.add("active","border-primary","bg-slate-50","dark:border-slate-800")
 }
}
fonts.forEach(function(button){
    
button.addEventListener("click",function(e){


    handelfontbutonclick(e)
})
})
function changecolor(e){

    button=e.target.closest('button')
    if(button!==null){

        const primary=button.dataset.primary
        const secondary=button.dataset.secondary
        htmlelement.style.setProperty("--color-primary",primary)
        htmlelement.style.setProperty("--color-secondary",primary)
        htmlelement.style.setProperty("--color-accent",primary)
        for(let i=0;i<coloroption.length;i++){
            coloroption[i].classList.remove("ring-2","ring-primary","ring-offset-2","ring-offset-white","dark:ring-offset-slate-900")
        }
 button.classList.add("ring-2","ring-primary","ring-offset-2","ring-offset-white","dark:ring-offset-slate-900")
        console.log(primary,secondary)
    }
}
colorsthem.addEventListener("click",function(e){
changecolor(e)
})

function  ressidebar(){
    closeicon()
    document.querySelector("button[data-font='tajawal']").click();
    document.querySelector("button[data-primary='#6366f1']").click();
}
restsetting.addEventListener("click",function(){
    ressidebar();
})

// =============================================================================
var track = document.getElementById('testimonials-carousel');
var slides = track.querySelectorAll('.testimonial-card');
var dots = document.querySelectorAll('.carousel-indicator');
var nextBtn = document.getElementById('next-testimonial');
var prevBtn = document.getElementById('prev-testimonial');
var current = 0;

function getVisibleCards() {
  if (window.innerWidth >= 1024) return 3;
  if (window.innerWidth >= 640) return 2;
  return 1;
}

function showSlide(index) {
  var visible = getVisibleCards();
  var maxIndex = Math.max(0, slides.length - visible);

  if (index < 0) index = maxIndex;
  if (index > maxIndex) index = 0;

  current = index;

  var step = 100 / visible;
  track.style.transform = 'translateX(' + (current * step) + '%)';

  for (var i = 0; i < dots.length; i++) {
    if (i === current) {
      dots[i].classList.add('bg-accent');
      dots[i].classList.remove('bg-slate-400');
      dots[i].setAttribute('aria-selected', 'true');
    } else {
      dots[i].classList.remove('bg-accent');
      dots[i].classList.add('bg-slate-400');
      dots[i].setAttribute('aria-selected', 'false');
    }
  }
}



nextBtn.onclick = function () {
  showSlide(current + 1);
};

prevBtn.onclick = function () {
  showSlide(current - 1);
};

for (var i = 0; i < dots.length; i++) {
  (function (index) {
    dots[index].onclick = function () {
      showSlide(index);
    };
  })(i);
}

window.onresize = function () {
  showSlide(current);
};

showSlide(0);


// =============================================================
document.addEventListener('DOMContentLoaded', () => {
  const navLinks = [...document.querySelectorAll('.nav-links a[href^="#"]')];
  const sections = [...document.querySelectorAll('section[id]')];
  const filters = [...document.querySelectorAll('#portfolio-filters .portfolio-filter')];
  const cards = [...document.querySelectorAll('#portfolio-grid .portfolio-item')];

  const syncNav = () => {
    const y = window.scrollY + 140;
    const current = sections.filter(s => y >= s.offsetTop && y < s.offsetTop + s.offsetHeight)[0];
    if (!current) return;
    navLinks.map(a => a.classList.toggle('active', a.getAttribute('href') === '#' + current.id));
  };

  filters.map(btn => btn.addEventListener('click', () => {
    const cat = btn.dataset.filter || 'all';
    filters.map(b => {
      const active = b === btn;
      b.classList.toggle('active', active);
      b.setAttribute('aria-pressed', active);
    });
    const shown = cards.filter(c => cat === 'all' || c.dataset.category === cat);
    cards.map(c => c.classList.toggle('hidden', !shown.includes(c)));
  }));

  window.addEventListener('scroll', syncNav, { passive: true });
  syncNav();
});

for (var i = 0; i < tabs.length; i++) {
  tabs[i].addEventListener('click', function () {
    var cat = this.dataset.filter;

    for (var j = 0; j < tabs.length; j++) {
      tabs[j].classList.toggle('active', tabs[j] === this);
      tabs[j].setAttribute('aria-pressed', tabs[j] === this ? 'true' : 'false');
    }

    for (var k = 0; k < cards.length; k++) {
      var card = cards[k];
      var show = cat === 'all' || card.dataset.category === cat;
      card.classList.toggle('hidden', !show);
    }
  });
}

var wrappers = document.querySelectorAll('.custom-select-wrapper');
for (var w = 0; w < wrappers.length; w++) {
  (function (wrapper) {
    var selectBox = wrapper.querySelector('.custom-select');
    var optionsBox = wrapper.querySelector('.custom-options');
    var selectedText = wrapper.querySelector('.selected-text');
    var options = wrapper.querySelectorAll('.custom-option');
    if (!selectBox || !optionsBox) return;

    selectBox.addEventListener('click', function (e) {
      e.stopPropagation();
      var isOpen = !optionsBox.classList.contains('hidden');
      optionsBox.classList.toggle('hidden', isOpen);
      selectBox.setAttribute('aria-expanded', isOpen ? 'false' : 'true');
    });

    for (var o = 0; o < options.length; o++) {
      options[o].addEventListener('click', function () {
        var val = this.dataset.value || this.textContent.trim();
        if (selectedText) {
          selectedText.textContent = val;
          selectedText.classList.remove('text-slate-500', 'dark:text-slate-400');
        }
        optionsBox.classList.add('hidden');
        selectBox.setAttribute('aria-expanded', 'false');
      });
    }
  })(wrappers[w]);
}

document.addEventListener('click', function () {
  var allOptions = document.querySelectorAll('.custom-options');
  for (var i = 0; i < allOptions.length; i++) {
    allOptions[i].classList.add('hidden');
  }
});



// =================================scroll-spay============================


const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('header nav a');
const mobileMenu = document.querySelector('header nav');  
const menuToggle = document.querySelector('[aria-label="menu"], .menu-toggle');

function setActiveLink(id) {
  navLinks.forEach((link) => {
    const isMatch = link.getAttribute('href') === `#${id}`;
    link.classList.toggle('active', isMatch);
    if (isMatch) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  });
}


sections.forEach((section) => observer.observe(section));

window.addEventListener(
  'scroll',
  () => {
    const nearBottom =
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 1;

    if (nearBottom && sections.length) {
      setActiveLink(sections[sections.length - 1].id);
    }
  },
  { passive: true }
);

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    mobileMenu?.classList.remove('open', 'active', 'show');
    menuToggle?.setAttribute('aria-expanded', 'false');
  });
});





