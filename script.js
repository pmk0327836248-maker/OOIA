// data ảnh ban đầu
const HERO_SLIDES = [
    { id: 1, type: 'image', src: 'https://assets.vogue.com/photos/6939ce24672674ea722296a1/16:9/w_1280%2Cc_limit/2doechii_1-ezgif.com-video-to-gif-converter%2520(1).gif', title: "ESSENTIAL ELEGANCE", subtitle: "Vẻ đẹp tối giản.", btnText: "KHÁM PHÁ", targetId: "cat_1" },
    { id: 2, type: 'image', src: 'https://assets.vogue.com/photos/68e58b7c8c5cb304e0c1028e/16:9/w_1920%2Cc_limit/PFW_SS26_streetstyle_day8_philoh_03.jpg', title: "WINTER LAYERS", subtitle: "Ấm áp và phong cách.", btnText: "XEM BST", targetId: "cat_2" },
    { id: 3, type: 'image', src: 'https://assets.vogue.com/photos/6941ccde1117f69e11df3276/master/w_1920,c_limit/121625_bestalbums2025_collage%20(1).jpg', title: "URBAN MOVEMENT", subtitle: "Tự do khám phá.", btnText: "MUA NGAY", targetId: "cat_3" },
    { id: 4, type: 'image', src: 'https://www.prada.com/content/dam/pradaspa/home_page/2025/10/Holiday/pradasphere/Pradasphere_DT.jpg/_jcr_content/renditions/cq5dam.web.3360.3360.jpg', title: "MODERN CLASSICS", subtitle: "Thiết kế kinh điển.", btnText: "CHI TIẾT", targetId: "cat_1" }
];

const ALL_PRODUCTS = [
    { id: 1, name: "Áo Cashmere V-Neck", price: 1299000, image: "https://cdn.shopify.com/s/files/1/0123/5065/2473/files/CALIFORNIA_CASHMERE_V-NECK_DRESS_NAVY2.jpg?v=1709177309&format=webp&width=1800&height=1800", category: "Outerwear" },
    { id: 2, name: "Áo Len Mùa Đông", price: 799000, originalPrice: 999000, image: "https://www.jcrew.com/s7-img-facade/BI841_BL8133?hei=380&crop=0,0,304,0", tag: "Sale", category: "Knitwear" },
    { id: 3, name: "Quần Tây Office", price: 799000, image: "https://www.jcrew.com/s7-img-facade/CM298_SR7781?hei=380&crop=0,0,304,0", category: "Bottoms" },
    { id: 4, name: "Áo Sơ Mi Basic", price: 499000, image: "https://www.jcrew.com/s7-img-facade/CM297_SR7307?hei=380&crop=0,0,304,0", category: "Shirts" },
    { id: 5, name: "Áo Thun Cotton", price: 399000, image: "https://www.jcrew.com/s7-img-facade/CO480_SR8417?hei=380&crop=0,0,304,0", category: "T-Shirts" },
    { id: 6, name: "Quần Jeans Slim", price: 999000, image: "https://www.jcrew.com/s7-img-facade/AR885_NA0111?hei=640&crop=0,0,512,0", tag: "New", category: "Jeans" },
    { id: 7, name: "Áo Khoác Dài", price: 1499000, image: "https://www.jcrew.com/s7-img-facade/CO474_BL5678?hei=380&crop=0,0,304,0", category: "Outerwear" },
    { id: 8, name: "Khăn Lụa", price: 299000, image: "https://www.jcrew.com/s7-img-facade/CO536_SR7721?hei=380&crop=0,0,304,0", category: "Accessories" },
    { id: 9, name: "Áo Len Cổ Lọ", price: 599000, image: "https://www.jcrew.com/s7-img-facade/CO495_BL7398?hei=380&crop=0,0,304,0", category: "Knitwear" },
    { id: 10, name: "Chân Váy Xếp Ly", price: 999000, image: "https://www.jcrew.com/s7-img-facade/BT793_NA6434?hei=380&crop=0,0,304,0", category: "Skirts" },
    { id: 11, name: "Áo Blazer", price: 1699000, image: "https://www.jcrew.com/s7-img-facade/CM304_HT3002?hei=380&crop=0,0,304,0", category: "Outerwear" },
    { id: 12, name: "Túi Xách Da", price: 399000, image: "https://www.jcrew.com/s7-img-facade/CO535_SR8604?hei=380&crop=0,0,304,0", category: "Accessories" }
];

const CATEGORY_SECTIONS = [
    { id: "cat_1", title: "OUTERWEAR", description: "Công nghệ giữ ấm tiên tiến.", bannerImage: "https://www.lofficielph.com/_next/image?url=https%3A%2F%2Fwww.datocms-assets.com%2F42755%2F1758715785-women_250719_lv_s10_052_b_lvcom_1920x1080_animation.jpg%3Fauto%3Dformat%252Ccompress%26cs%3Dsrgb&w=3840&q=75", products: ALL_PRODUCTS.slice(0, 4) },
    { id: "cat_2", title: "CASUAL", description: "Chất liệu cotton mềm mại.", bannerImage: "https://im.uniqlo.com/global-cms/spa/resb3c2de9e8b169740c7f2ca991039164cfr.jpg", products: ALL_PRODUCTS.slice(4, 8) },
    { id: "cat_3", title: "OFFICE", description: "Lịch lãm chốn công sở.", bannerImage: "http://fashionnet.vn/public/uploads/images/peter-do-ss22-fashion-show-main(1).jpg", products: ALL_PRODUCTS.slice(8, 12) }
];


let currentState = {
    slideIndex: 0
};

// INIT
document.addEventListener('DOMContentLoaded', () => {
    // Render ảnh cho web
    renderHero();
    renderCategories();
    
    // tự động run slide
    setInterval(() => changeSlide(1), 8000);
    
    
    const nav = document.getElementById('header') || document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (nav) {
            if (window.scrollY > 20) nav.classList.add('scrolled');
            else nav.classList.remove('scrolled');
        }
    });

    //  Smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            const targetElement = document.querySelector(targetId);
            if (targetElement) targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });

    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible'); //  class visible
                observer.unobserve(entry.target); 
            }
        });
    }, { threshold: 0.1 }); 

    
    const hiddenElements = document.querySelectorAll('.fade-in-scroll');
    hiddenElements.forEach(el => observer.observe(el));
    
    // Set timeout
    setTimeout(() => {
        hiddenElements.forEach(el => el.classList.add('visible'));
    }, 1000);
});

// render ảnh
function renderHero() {
    const container = document.getElementById('hero-slides');
    const indicators = document.getElementById('hero-indicators');
    if (!container || !indicators) return; 

    container.innerHTML = HERO_SLIDES.map((slide, idx) => `
        <div class="hero-slide ${idx === 0 ? 'active' : ''}" id="slide-${idx}">
            <div class="hero-media" style="background-image: url('${slide.src}'); background-size: cover; background-position: center;"></div>
            <div class="hero-overlay"></div>
            <div class="hero-content">
                <div class="hero-text">
                    <h2>${slide.title}</h2>
                    <p>${slide.subtitle}</p>
                    <button onclick="document.getElementById('${slide.targetId}').scrollIntoView({behavior:'smooth'})" class="hero-btn">${slide.btnText}</button>
                </div>
            </div>
        </div>
    `).join('');
    
    indicators.innerHTML = HERO_SLIDES.map((_, idx) => `<div onclick="goToSlide(${idx})" class="indicator ${idx === 0 ? 'active' : ''}" id="indicator-${idx}"></div>`).join('');
}

function renderCategories() {
    const mainContent = document.getElementById('main-content');
    if (!mainContent) return; 

    mainContent.innerHTML = CATEGORY_SECTIONS.map(section => `
        <section id="${section.id}" class="category-section">
            <div class="container">
                <div class="section-header"><h3>${section.title}</h3><div class="divider"></div></div>
                <div class="banner-img-wrap"><img src="${section.bannerImage}" class="banner-img"></div>
                <div class="cat-content">
                    <div class="cat-desc"><p>${section.description}</p><button class="outline-btn">Xem Tất Cả</button></div>
                    <div class="product-grid">${section.products.map(p => renderProductCard(p)).join('')}</div>
                </div>
            </div>
        </section>
    `).join('');
}

function renderProductCard(product) {
    return `
        <div class="product-card">
            <div class="p-img-box">
                <img src="${product.image}" class="p-img">
                ${product.tag ? `<span class="p-tag ${product.tag === 'Sale' ? 'tag-sale' : 'tag-new'}">${product.tag}</span>` : ''}
                <button onclick="window.location.href='shop.html'" class="add-cart-btn">Mua ngay</button>
            </div>
            <div class="p-info">
                <div style="flex:1"><h4 class="p-name">${product.name}</h4><div><span class="p-price">${product.price.toLocaleString()} ₫</span></div></div>
            </div>
        </div>`;
}

// làm con slide
function changeSlide(direction) { 
    goToSlide((currentState.slideIndex + direction + HERO_SLIDES.length) % HERO_SLIDES.length); 
}

function goToSlide(index) {
    const slides = document.querySelectorAll('.hero-slide');
    const indicators = document.querySelectorAll('.indicator');
    if (slides.length === 0) return;

    slides[currentState.slideIndex].classList.remove('active');
    indicators[currentState.slideIndex].classList.remove('active');
    currentState.slideIndex = index;
    slides[index].classList.add('active');
    indicators[index].classList.add('active');
}