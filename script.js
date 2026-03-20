const sections = document.querySelectorAll(".content-section");
const buttons = document.querySelectorAll(".menu-button");

function initializeSections() {
    sections.forEach((section) => {
        if (section.id !== "anasayfa") {
            section.classList.add("hidden");
        }
    });
}
initializeSections();

buttons.forEach((button) => {
    button.addEventListener("click", () => {
        const targetSection = button.getAttribute("data-section");

        sections.forEach((section) => {
            section.classList.add("hidden");
        });

        const targetElement = document.getElementById(targetSection);
        if (targetElement) {
            targetElement.classList.remove("hidden");
        }
    });
});

const hemenBaslayinButton = document.querySelector(".cta-button");
if (hemenBaslayinButton) {
    hemenBaslayinButton.addEventListener("click", () => {
        sections.forEach((section) => {
            section.classList.add("hidden");
        });

        const contactSection = document.getElementById("iletisim");
        if (contactSection) {
            contactSection.classList.remove("hidden");
        }
    });
}

const contactForm = document.querySelector(".contact-form");
if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault(); 

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();

        if (!name || !email || !subject || !message) {
            alert("lütfen bu alanları doldurunuz");
            return;
        }

        alert(`teşekkürler ${name}!\n mesajınız alındı.\n\nE-posta: ${email}\nKonu: ${subject}\nMesaj: ${message}`);

        contactForm.reset();
    });
}

const hamburgerMenu = document.getElementById("hamburger-menu");
const mobileMenu = document.querySelector(".menu.mobile-menu");

hamburgerMenu.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
});

const loginForm = document.querySelector(".login-form");
if (loginForm) {
    loginForm.addEventListener("submit", function (event) {
        event.preventDefault(); 

        const username = document.getElementById("login-username").value.trim();
        const password = document.getElementById("login-password").value.trim();

        if (!username || !password) {
            alert("lütfen kullanıcı adı ve şifre kısımlarını doldurunuz");
            return;
        }

        alert(`hoş geldiniz, ${username}!`);
        loginForm.reset();
    });
}

const registerForm = document.querySelector(".register-form");
if (registerForm) {
    registerForm.addEventListener("submit", function (event) {
        event.preventDefault(); 

        const fullName = document.getElementById("register-fullname").value.trim();
        const username = document.getElementById("register-username").value.trim();
        const password = document.getElementById("register-password").value.trim();

        if (!fullName || !username || !password) {
            alert("lütfen bu alanları doldurunuz");
            return;
        }

        alert(`kayıt başarılı, ${fullName}! giriş yapabilirsiniz`);
        registerForm.reset();
    });
}
let slideIndex = 0;
showSlides(slideIndex);

function plusSlides(n) {
    showSlides(slideIndex += n);
}

function showSlides(n) {
    const slides = document.querySelectorAll(".slide");
    if (n >= slides.length) slideIndex = 0;
    if (n < 0) slideIndex = slides.length - 1;

    slides.forEach(slide => {
        slide.style.display = "none";
    });

    slides[slideIndex].style.display = "block";
}

setInterval(() => {
    plusSlides(1);
}, 5000);
document.addEventListener("DOMContentLoaded", () => {
    const menuToggle = document.getElementById("menuToggle");
    const menu = document.querySelector(".menu");

    menuToggle.addEventListener("click", () => {
        menu.classList.toggle("hidden");
    });

    const sections = document.querySelectorAll(".content-section");
    const buttons = document.querySelectorAll(".menu-button");

    buttons.forEach(button => {
        button.addEventListener("click", () => {
            const target = button.getAttribute("data-section");

            sections.forEach(section => section.classList.add("hidden"));
            document.getElementById(target).classList.remove("hidden");
        });
    });
});

document.querySelectorAll(".zoom-img").forEach(img => {
    img.addEventListener("click", () => {
        const newWindow = window.open(img.src, "_blank");
        newWindow.focus();
    });
});

document.addEventListener("DOMContentLoaded", () => {
    const popUpSection = document.querySelector("#pop-up-section");
    const closePopUpButton = document.querySelector("#closePopUp");

    if (popUpSection) {
        setTimeout(() => {
            popUpSection.classList.remove("hidden");
        }, 3000); 
    }

    if (closePopUpButton) {
        closePopUpButton.addEventListener("click", () => {
            popUpSection.classList.add("hidden");
        });
    }
});
document.addEventListener("DOMContentLoaded", () => {
    const menuToggle = document.getElementById("menuToggle");
    const menu = document.querySelector(".menu.mobile-menu");

    menuToggle.addEventListener("click", () => {
        menu.classList.toggle("hidden");
    });

    const sections = document.querySelectorAll(".content-section");
    const buttons = document.querySelectorAll(".menu-button");

    buttons.forEach(button => {
        button.addEventListener("click", () => {
            const target = button.getAttribute("data-section");

            sections.forEach(section => section.classList.add("hidden"));

            document.getElementById(target).classList.remove("hidden");

            menu.classList.add("hidden");
        });
    });
});
document.addEventListener("DOMContentLoaded", () => {
    const forgotPasswordLink = document.getElementById("forgot-password");

    if (forgotPasswordLink) {
        forgotPasswordLink.addEventListener("click", (event) => {
            event.preventDefault();

            const email = prompt("Lütfen e-posta adresinizi giriniz:");
            if (email) {
                if (email.includes("@") && email.endsWith(".com")) {
                    alert(`Şifre sıfırlama bağlantısı ${email} adresine gönderildi.`);
                } else {
                    alert("Lütfen geçerli bir e-posta adresi giriniz @mail.com).");
                }
            } else {
                alert("E-posta adresi boş bırakılamaz.");
            }
        });
    }
});
const darkModeToggle = document.getElementById("dark-mode-toggle");

darkModeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        darkModeToggle.textContent = "☀️ Aydınlık Mod";
    } else {
        darkModeToggle.textContent = "🌙 Koyu Mod";
    }
});




