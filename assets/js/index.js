// TASK 1 Dark/Light Mode DONE
// select dark/light btn
var toggleBtn = document.getElementById("theme-toggle-button");
//select all elemnts have class dark
var elemnt = document.querySelector(".dark");
// addEvent on dark/light btn
toggleBtn.addEventListener("click", function () {
  elemnt.classList.toggle("dark");
var isDark = elemnt.classList.contains("dark");
localStorage.setItem("dark", isDark); 
});
if (localStorage.getItem("dark") === "true") {
  elemnt.classList.add("dark");
}
else{
  elemnt.classList.remove("dark");
}
// TASK 2 ScrollSpy DONE
var currentSection = "";
// select sections
var home = document.getElementById("hero-section");
var about = document.getElementById("about");
var portfolio = document.getElementById("portfolio");
var experience = document.getElementById("experience");
var testimonials = document.getElementById("testimonials");
var contact = document.getElementById("contact");

// addEvent on document
document.addEventListener("scroll", function () {
  if (
    window.scrollY >= home.offsetTop - 100 &&
    window.scrollY < home.offsetTop - 100 + home.offsetHeight
  ) {
    currentSection = home.getAttribute("id");
  }
  if (
    window.scrollY >= about.offsetTop - 100 &&
    window.scrollY < about.offsetTop - 100 + about.offsetHeight
  ) {
    currentSection = about.getAttribute("id");
  }
  if (
    window.scrollY >= portfolio.offsetTop - 100 &&
    window.scrollY < portfolio.offsetTop - 100 + portfolio.offsetHeight
  ) {
    currentSection = portfolio.getAttribute("id");
  }
  if (
    window.scrollY >= experience.offsetTop - 100 &&
    window.scrollY < experience.offsetTop - 100 + experience.offsetHeight
  ) {
    currentSection = experience.getAttribute("id");
  }
  if (
    window.scrollY >= testimonials.offsetTop - 100 &&
    window.scrollY < testimonials.offsetTop - 100 + testimonials.offsetHeight
  ) {
    currentSection = testimonials.getAttribute("id");
  }
  if (
    window.scrollY >= contact.offsetTop - 100 &&
    window.scrollY < contact.offsetTop - 100 + contact.offsetHeight
  ) {
    currentSection = contact.getAttribute("id");
  }
  updateNav();
});
// updateNav
function updateNav() {
  var homeNav = document.getElementById("home1");
  var aboutNav = document.getElementById("about1");
  var portfolioNav = document.getElementById("portfolio1");
  var experienceNav = document.getElementById("experience1");
  var testimonialsNav = document.getElementById("testimonials1");
  var contactNav = document.getElementById("contact1");

  homeNav.classList.remove("active1");
  aboutNav.classList.remove("active1");
  portfolioNav.classList.remove("active1");
  experienceNav.classList.remove("active1");
  testimonialsNav.classList.remove("active1");
  contactNav.classList.remove("active1");

  if (currentSection === "hero-section") {
    homeNav.classList.add("active1");
  } else if (currentSection === "about") {
    aboutNav.classList.add("active1");
  } else if (currentSection === "portfolio") {
    portfolioNav.classList.add("active1");
  } else if (currentSection === "experience") {
    experienceNav.classList.add("active1");
  } else if (currentSection === "testimonials") {
    testimonialsNav.classList.add("active1");
  } else if (currentSection === "contact") {
    contactNav.classList.add("active1");
  }
}
// TASK 3 nav&tabs
var filterBtns = document.querySelectorAll("#portfolio-filters button");
var allItems = document.querySelectorAll(".portfolio-item");

for (var i = 0; i < filterBtns.length; i++) {
  filterBtns[i].addEventListener("click", function (e) {
    var clickedBtn = e.target;
    var category = clickedBtn.getAttribute("data-filter");

   
    var visibleItems = [];
    for (var i2 = 0; i2 < allItems.length; i2++) {
      if (allItems[i2].style.display !== "none") {
        visibleItems.push(allItems[i2]);
      }
    }

    var doneCount = 0;
    var total = visibleItems.length;

    function afterAllFadedOut() {
      for (var i3 = 0; i3 < allItems.length; i3++) {
        var item = allItems[i3];

        if ( category === "all" || item.getAttribute("data-category") === category) {
          item.style.display = "";
          item.offsetWidth; 
          item.classList.remove("fade-out");
        } else {
          item.style.display = "none";
        }
      }
    }

    if (total === 0) {
      afterAllFadedOut();
    } else {
      for (var j = 0; j < visibleItems.length; j++) {
        var vItem = visibleItems[j];

        vItem.classList.remove("fade-out");
        vItem.offsetWidth;
        vItem.classList.add("fade-out");

        vItem.addEventListener("transitionend", function handler(e2) {
          if (e2.propertyName !== "opacity") return;
          e2.target.removeEventListener("transitionend", handler);

          doneCount++;
          if (doneCount === total) {
            afterAllFadedOut();
          }
        });
      }
    }

    for (var k = 0; k < filterBtns.length; k++) {
      filterBtns[k].classList.remove("tapActive");
      filterBtns[k].classList.remove("active");
      filterBtns[k].classList.remove(
        "bg-linear-to-r",
        "from-primary",
        "to-secondary",
        "text-white",
      );
      filterBtns[k].classList.add(
        "bg-white",
        "dark:bg-slate-800",
        "text-slate-600",
        "dark:text-slate-300",
        "border",
        "border-slate-300",
        "dark:border-slate-700",
      );
    }

    clickedBtn.classList.remove(
      "bg-white",
      "dark:bg-slate-800",
      "text-slate-600",
      "dark:text-slate-300",
      "border",
      "border-slate-300",
      "dark:border-slate-700",
    );
    clickedBtn.classList.add("tapActive");
  });
}
// TASK 4 cursols
var nextBtn = document.getElementById("next-testimonial");
var prevBtn = document.getElementById("prev-testimonial");
var carousel = document.getElementById("testimonials-carousel");
var cards = document.querySelectorAll(".testimonial-card");
var indicators = document.querySelectorAll(".carousel-indicator");

var totalCards = cards.length;
var visibleCards = 3;
var currentIdx = 0;

function getWidth() {
  return cards[0].getBoundingClientRect().width;
}

function updateCursol() {
  var cardWidth = getWidth();
  var offset = currentIdx * cardWidth;
  carousel.style.transform = `translateX(${offset}px)`;
  for (var j = 0; j < indicators.length; j++) {
    indicators[j].addEventListener("click", function (e) {
      var clickedIndex = Number(e.target.getAttribute("data-index"));
      currentIdx = clickedIndex;
      updateCursol();
    });
  }
  updateIndicators();
}

function updateIndicators() {
  var activeIndex = currentIdx;
  for (var i = 0; i < indicators.length; i++) {
    if (i === activeIndex) {
      indicators[i].setAttribute("aria-selected", "true");
      indicators[i].classList.add("bg-accent");
      indicators[i].classList.remove("bg-slate-400", "dark:bg-slate-600");
    } else {
      indicators[i].setAttribute("aria-selected", "false");
      indicators[i].classList.remove("bg-accent");
      indicators[i].classList.add("bg-slate-400", "dark:bg-slate-600");
    }
  }
}

nextBtn.addEventListener("click", function () {
  var maxIndex = totalCards - visibleCards;
  if (currentIdx >= maxIndex) {
    currentIdx = 0;
  } else {
    currentIdx++;
  }
  updateCursol();
});

prevBtn.addEventListener("click", function () {
  var maxIndex = totalCards - visibleCards;
  if (currentIdx <= 0) {
    currentIdx = maxIndex;
  } else {
    currentIdx--;
  }
  updateCursol();
});

window.addEventListener("resize", updateCursol);

updateCursol();
//TASK 5 gear icon
var savedFont = localStorage.getItem("fontType");

if (savedFont) {
  document.body.style.fontFamily = savedFont;
}
var gearBtn = document.getElementById("settings-toggle");
var sidebar = document.getElementById("settings-sidebar");
var closeBtn = document.getElementById("close-settings");

gearBtn.addEventListener("click", function () {
  sidebar.classList.remove("translate-x-full");
  sidebar.setAttribute("aria-hidden", "false");
  gearBtn.setAttribute("aria-expanded", "true");
  gearBtn.style.right = "320px";
});
closeBtn.addEventListener("click", function () {
  sidebar.classList.add("translate-x-full");
  sidebar.setAttribute("aria-hidden", "true");
  gearBtn.setAttribute("aria-expanded", "false");
  gearBtn.style.right = "0";
});

document.addEventListener("click", function (e) {
  var isClickInsideSidebar = sidebar.contains(e.target);
  var isClickOnGearBtn = gearBtn.contains(e.target);

  if (!isClickInsideSidebar && !isClickOnGearBtn) {
    sidebar.classList.add("translate-x-full");
    sidebar.setAttribute("aria-hidden", "true");
    gearBtn.setAttribute("aria-expanded", "false");
    gearBtn.style.right = "0";
  }
});

var fontOption = document.querySelectorAll(".font-option");
// set font on browser from localstorage
var savedFont = localStorage.getItem("fontType");

if (savedFont != null) {
  document.body.style.fontFamily = savedFont;
} else {
  document.body.style.fontFamily = "Tajawal";
}
// add checkedFont on default || saved
for (var k = 0; k < fontOption.length; k++) {
  if (savedFont != null) {
    if (fontOption[k].getAttribute("data-font") == savedFont) {
      fontOption[k].classList.add("checkedFont");
    }
  } else {
    if (fontOption[k].getAttribute("data-font") == "tajawal") {
      fontOption[k].classList.add("checkedFont");
    }
  }
}

for (var i = 0; i < fontOption.length; i++) {
  fontOption[i].addEventListener("click", function (e) {
    var selectedOption = e.currentTarget;
    var body = document.body;
    var fontValue = selectedOption.getAttribute("data-font");

    for (var j = 0; j < fontOption.length; j++) {
      fontOption[j].classList.remove("checkedFont");
    }

    if (fontValue == "alexandria") {
      body.style.fontFamily = "Alexandria";
    } else if (fontValue == "tajawal") {
      body.style.fontFamily = "Tajawal";
    } else if (fontValue == "cairo") {
      body.style.fontFamily = "Cairo";
    }

    selectedOption.classList.add("checkedFont");
    localStorage.setItem("fontType", fontValue);
  });
}
// colours section

var themes = [
  {
    preview: "#8b5cf6",
    primary: "#6366f1",
    secondary: "#8b5cf6",
    accent: "#882CD9"
  },
  {
    preview: "linear-gradient(135deg,#ec4899,#f97316)",
    primary: "#ec4899",
    secondary: "#f97316",
    accent: "#fb7185"
  },
  {
    preview: "#10b981",
    primary: "#10b981",
    secondary: "#34d399",
    accent: "#6ee7b7"
  },
  {
    preview: "linear-gradient(135deg,#3b82f6,#06b6d4)",
    primary: "#3b82f6",
    secondary: "#06b6d4",
    accent: "#0ea5e9"
  },
  {
    preview: "#f43f5e",
    primary: "#f43f5e",
    secondary: "#fb7185",
    accent: "#fda4af"
  },
  {
    preview: "#f59e0b",
    primary: "#f59e0b",
    secondary: "#fbbf24",
    accent: "#fde68a"
  }
];
// set theme from local storage
var savedTheme = localStorage.getItem("themeIndex");

if (savedTheme != null) {
  document.documentElement.style.setProperty("--color-primary", themes[savedTheme].primary);
  document.documentElement.style.setProperty("--color-secondary", themes[savedTheme].secondary);
  document.documentElement.style.setProperty("--color-accent", themes[savedTheme].accent);
}
function displayColours() {
  var cartona = "";
  for (var i = 0; i <6; i++) {
cartona += `
<div class="color-circle"
     data-index="${i}"
     style="background:${themes[i].preview}">
</div>
`;
  }
  document.getElementById("theme-colors-grid").innerHTML = cartona;
}

displayColours();

var coloursBtn = document.querySelectorAll(".color-circle");

if (savedTheme != null) {
  coloursBtn[savedTheme].classList.add("activeColour");
} else {
  coloursBtn[0].classList.add("activeColour"); 
}
for (var i = 0; i < coloursBtn.length; i++) {
  coloursBtn[i].addEventListener("click", function (e) {
    var currentColour = e.currentTarget;
  
    for (var j = 0; j < coloursBtn.length; j++) {
      coloursBtn[j].classList.remove("activeColour");
    }
    currentColour.classList.add("activeColour")

var index =currentColour.dataset.index;

document.documentElement.style.setProperty("--color-primary", themes[index].primary);
document.documentElement.style.setProperty("--color-secondary", themes[index].secondary);
document.documentElement.style.setProperty("--color-accent", themes[index].accent);

localStorage.setItem("themeIndex", index);
  });
}
// rest everything
var resetBtn=document.getElementById("reset-settings")

resetBtn.addEventListener("click",function(){

  document.body.style.fontFamily = "Tajawal";

  for (var i = 0; i < fontOption.length; i++) {
  fontOption[i].classList.remove("checkedFont");
}
     fontOption[1].classList.add("checkedFont");
      localStorage.setItem("fontType","tajawal" );

      document.documentElement.style.setProperty("--color-primary", themes[0].primary);
document.documentElement.style.setProperty("--color-secondary", themes[0].secondary);
document.documentElement.style.setProperty("--color-accent", themes[0].accent);
for (var i = 0; i < coloursBtn.length; i++) {
  coloursBtn[i].classList.remove("activeColour");
}

coloursBtn[0].classList.add("activeColour");
localStorage.setItem("themeIndex", 0);
})
//TASK 6 rocketBtn 

// appear & disappear rocketBtn
var scrollBtn = document.getElementById("scrollTopBtn");

document.addEventListener("scroll", function () {

    if (window.scrollY > home.offsetHeight - 100) {
        scrollBtn.classList.add("show");
    } else {
        scrollBtn.classList.remove("show");
    }

});
// transfer to heroSection
scrollBtn.addEventListener("click",function(){
   home.scrollIntoView({
    behavior: "smooth"
  });
})
// open Lists
var projectType = document.querySelectorAll(".custom-select");
var typesOptions = document.querySelectorAll(".custom-options");
var roleOption = document.querySelectorAll(".custom-option");
var selectedOption = document.querySelectorAll(".selected-text");

document.addEventListener("click", function (e) {
for(var i=0;i<typesOptions.length;i++){
    if (!projectType[i].contains(e.target) && !typesOptions[i].contains(e.target)) {
    typesOptions[i].classList.add("hidden");
  }
}
});

for (let i = 0; i < projectType.length; i++) {

  projectType[i].addEventListener("click", function () {
    typesOptions[i].classList.toggle("hidden");
  });

}

for (let i = 0; i < roleOption.length; i++) {

  roleOption[i].addEventListener("click", function (e) {

    var option = e.target;

    if (i < 5) {
      selectedOption[0].textContent = option.textContent;
      typesOptions[0].classList.add("hidden");
    } else {
      selectedOption[1].textContent = option.textContent;
      typesOptions[1].classList.add("hidden");
    }

  });

}


// validation for inputs
var fullNameInput=document.getElementById("fullname")
var emailInput=document.getElementById("email")
var phoneInput=document.getElementById("phone")
var detailsOption=document.getElementById("projectdetails")

var fullnameAlert = document.getElementById("fullnameAlert");
var emailAlert = document.getElementById("emailAlert");
var phoneAlert = document.getElementById("phoneAlert");
var projectdetailsAlert = document.getElementById("projectdetailsAlert");

function validation(element) {
  var regax={
  fullname: /^[A-Za-z\u0600-\u06FF\s]{3,20}$/,
  email: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[A-Za-z]{2,}$/,
  phone: /^(010|011|012|015)\d{8}$/,
  projectdetails: /^.{10,500}$/
  }
var result=regax[element.id].test(element.value)
  if (result) {
    element.nextElementSibling.classList.add("hidden");
    return true
  } else {
   element.nextElementSibling.classList.remove("hidden");
   return false
  }
}
function clear(){
  fullNameInput.value=null
  emailInput.value=null
  phoneInput.value=null
  detailsOption.value=null
 
  selectedOption[0].textContent = "اختر نوع المشروع";
  selectedOption[1].textContent = "اختر الميزانية";
}
var form = document.getElementById("contactForm");

form.addEventListener("submit", function (e) {

  e.preventDefault();

  if (
    validation(fullNameInput) &&
    validation(emailInput) &&
    validation(phoneInput) &&
    validation(detailsOption)
  ) {
  Swal.fire({
    icon: "success",
    title: "تم إرسال رسالتك بنجاح!",
    text: "شكرًا لتواصلك معنا. سنرد عليك في أقرب وقت ممكن.",
    confirmButtonText: "حسنًا",
    confirmButtonColor: "#7c5cff",
    background: "#1f2937",
    color: "#fff",
    allowOutsideClick: false
  });
    clear()
  }

});