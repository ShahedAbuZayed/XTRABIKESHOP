document.addEventListener("DOMContentLoaded", () => {

    /* ================= 1. حركة الصورة الرئيسية (Hero Section) ================= */
    const heroWrapper = document.querySelector('.hero-image-wrapper');
    const heroBike = document.querySelector('.bike-container');

    if (heroWrapper && heroBike) {
        const moveFactor = 15;
        heroWrapper.addEventListener('mousemove', (e) => {
            const rect = heroWrapper.getBoundingClientRect();
            const xPos = (e.clientX - rect.left) / rect.width - 0.5;
            const yPos = (e.clientY - rect.top) / rect.height - 0.5;
            const rotateY = xPos * moveFactor;
            const rotateX = -yPos * moveFactor;
            heroBike.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });

        heroWrapper.addEventListener('mouseleave', () => {
            heroBike.style.transition = 'transform 0.5s ease';
            heroBike.style.transform = 'rotateX(0deg) rotateY(0deg)';
            setTimeout(() => { heroBike.style.transition = 'transform 0.1s ease-out'; }, 500);
        });
    }

    /* ================= 2. حركة القسم الثاني (Tilt Container) ================= */
    const secondSection = document.getElementById("bike-tilt") || document.getElementById("tilt-container");
    const secondImage = document.getElementById("moving-bike");

    if (secondSection && secondImage) {
        secondSection.addEventListener("mousemove", (e) => {
            const rect = secondSection.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (centerY - y) / 15;
            const rotateY = (x - centerX) / 15;
            const moveX = (x - centerX) / 10;
            const moveY = (y - centerY) / 10;

            secondImage.style.transition = "transform 0.1s ease-out";
            secondImage.style.transform = `translate(${moveX}px, ${moveY}px) perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
        });

        secondSection.addEventListener("mouseleave", () => {
            secondImage.style.transition = "transform 0.5s ease";
            secondImage.style.transform = `translate(0px, 0px) perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)`;
        });
    }

    /* ================= 3. حركات كروت المميزات (Touch & Mouse) ================= */
    const featureCards = document.querySelectorAll('.feature-card');
    
    featureCards.forEach(card => {
        // حركة الماوس
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const rotateX = (rect.height / 2 - y) / 10;
            const rotateY = (x - rect.width / 2) / 10;
            card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
        });

        // حركة اللمس (للموبايل)
        card.addEventListener('touchmove', (e) => {
            const rect = card.getBoundingClientRect();
            const touch = e.touches[0];
            const x = touch.clientX - rect.left;
            const y = touch.clientY - rect.top;
            const rotateX = (rect.height / 2 - y) / 10;
            const rotateY = (x - rect.width / 2) / 10;
            card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
        });

        // العودة للوضع الطبيعي
        const resetCard = () => card.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1)';
        card.addEventListener('mouseleave', resetCard);
        card.addEventListener('touchend', resetCard);
    });

    /* ================= 4. الوظائف الإضافية (سلة، مفضلة، FAQ) ================= */
    
    // سلة المشتريات والمفضلة
    const updateStorage = (btn, key) => {
        const card = btn.closest(".bk-card");
        const product = {
            title: card.querySelector(".bk-title").innerText,
            price: card.querySelector(".new-price, .bk-new-price")?.innerText,
            image: card.querySelector(".bk-main-bike").src
        };
        let items = JSON.parse(localStorage.getItem(key)) || [];
        if (key === "cart" && !items.some(i => i.title === product.title)) {
            items.push(product);
            btn.classList.add("added");
            btn.innerHTML = "Added ✓";
        } else if (key === "wishlist") {
            btn.classList.toggle("active");
            const icon = btn.querySelector("i");
            icon.classList.toggle("far"); icon.classList.toggle("fas");
            if (btn.classList.contains("active")) items.push(product);
            else items = items.filter(i => i.title !== product.title);
        }
        localStorage.setItem(key, JSON.stringify(items));
    };

    document.querySelectorAll(".bk-add-cart").forEach(b => b.addEventListener("click", () => updateStorage(b, "cart")));
    document.querySelectorAll(".wishlist-btn").forEach(b => b.addEventListener("click", () => updateStorage(b, "wishlist")));

    // FAQ
    document.querySelectorAll('.faq-question').forEach(q => {
        q.addEventListener('click', () => q.parentElement.classList.toggle('active'));
    });

    // Swiper
    if (typeof Swiper !== "undefined") {
        new Swiper(".mySwiper", {
            loop: true,
            autoplay: { delay: 2000, disableOnInteraction: false },
            pagination: { el: ".swiper-pagination", clickable: true },
            navigation: { nextEl: ".swiper-button-next", prevEl: ".swiper-button-prev" }
        });
    }

  
    const scrollBtn = document.getElementById("scrollTop");
    if (scrollBtn) scrollBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
});
function toggleTestimonial() {
    const item1 = document.getElementById('item-1');
    const item2 = document.getElementById('item-2');

    if (!item1 || !item2) return;

    if (item1.classList.contains('active')) {
        item1.classList.remove('active');
        item2.classList.add('active');
    } else {
        item2.classList.remove('active');
        item1.classList.add('active');
    }
}
document.addEventListener('DOMContentLoaded', function() {
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const nav = document.querySelector('.desktop-nav'); 
    const menuIcon = menuBtn ? menuBtn.querySelector('i') : null;

    if (menuBtn && nav) {
        menuBtn.addEventListener('click', function(e) {
            e.stopPropagation(); 
            nav.classList.toggle('active');
            

            if (menuIcon) {
                if (nav.classList.contains('active')) {
                    menuIcon.classList.replace('fa-bars', 'fa-times');
                } else {
                    menuIcon.classList.replace('fa-times', 'fa-bars');
                }
            }
        });
    }

   
    document.addEventListener('click', function(e) {
        if (nav && !nav.contains(e.target) && !menuBtn.contains(e.target)) {
            nav.classList.remove('active');
            if (menuIcon) menuIcon.classList.replace('fa-times', 'fa-bars');
        }
    });
});