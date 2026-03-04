import { generate_pdf } from './pdf_generator.js';

document.addEventListener("DOMContentLoaded", () => {
    lucide.createIcons();
    
    gsap.registerPlugin(ScrollTrigger);

    gsap.fromTo(".hero-content", 
        { opacity: 0, y: 30 }, 
        { duration: 1.5, opacity: 1, y: 0, ease: "power3.out", delay: 0.2 }
    );

    gsap.utils.toArray('.reveal').forEach(elem => {
        gsap.fromTo(elem,
            { autoAlpha: 0, y: 40 },
            {
                scrollTrigger: {
                    trigger: elem,
                    start: "top 85%",
                    toggleActions: "play none none reverse"
                },
                duration: 1,
                autoAlpha: 1,
                y: 0,
                ease: "power2.out"
            }
        );
    });

    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('shadow-lg', 'bg-charcoal-900/95');
            navbar.classList.remove('bg-charcoal-900/80');
        } else {
            navbar.classList.remove('shadow-lg', 'bg-charcoal-900/95');
            navbar.classList.add('bg-charcoal-900/80');
        }
    });

    const mobileMenuBtn = document.getElementById('mobile_menu_btn');
    const mobileMenu = document.getElementById('mobile_menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
        });
    });

    loadMenuData();
    loadReviewsData();

    document.getElementById('download_menu_btn').addEventListener('click', generate_pdf);
});

async function loadMenuData() {
    try {
        const response = await fetch('menu_data.json');
        const data = await response.json();
        renderMenuTabs(data);
        if (data.length > 0) {
            renderMenuItems(data[0].items);
        }
    } catch (error) {
        console.error("Failed to load menu data", error);
    }
}

function renderMenuTabs(data) {
    const tabsContainer = document.getElementById('category_tabs');
    tabsContainer.innerHTML = '';

    data.forEach((categoryData, index) => {
        const btn = document.createElement('button');
        const isActive = index === 0;
        
        btn.className = `px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 border ${
            isActive 
            ? 'bg-gold-400 text-charcoal-900 border-gold-400' 
            : 'bg-transparent text-gray-400 border-white/10 hover:bg-white/5 hover:text-white'
        }`;
        btn.textContent = categoryData.category;
        
        btn.addEventListener('click', () => {
            const allBtns = tabsContainer.querySelectorAll('button');
            allBtns.forEach(b => {
                b.className = 'px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 border bg-transparent text-gray-400 border-white/10 hover:bg-white/5 hover:text-white';
            });
            btn.className = 'px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 border bg-gold-400 text-charcoal-900 border-gold-400';
            renderMenuItems(categoryData.items);
        });
        
        tabsContainer.appendChild(btn);
    });
}

function renderMenuItems(items) {
    const container = document.getElementById('menu_container');
    container.innerHTML = '';
    
    items.forEach(item => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'menu-item-row flex items-center justify-between p-4 hover:bg-white/5 transition-colors group rounded-xl';
        
        const nameDiv = document.createElement('div');
        nameDiv.className = 'flex flex-col sm:flex-row sm:items-center gap-2';
        
        const nameText = document.createElement('span');
        nameText.className = 'text-gray-200 font-medium group-hover:text-white transition-colors text-base md:text-lg';
        nameText.textContent = item.name;
        nameDiv.appendChild(nameText);
        
        if (item.special) {
            const badge = document.createElement('span');
            badge.className = 'inline-flex items-center gap-1 text-[10px] md:text-xs bg-gold-400/10 text-gold-400 px-2 py-0.5 rounded border border-gold-400/20 w-max';
            badge.innerHTML = '<i data-lucide="star" class="w-3 h-3 fill-gold-400"></i> Chef\'s Special';
            nameDiv.appendChild(badge);
        }
        
        const actionDiv = document.createElement('div');
        actionDiv.className = 'flex items-center gap-4 pl-4';
        
        const priceText = document.createElement('span');
        priceText.className = 'text-gold-400 font-serif text-lg md:text-xl';
        priceText.textContent = `₹${item.price}`;
        
        const encodedMsg = encodeURIComponent(`Hi I want to order ${item.name} from Take N Taste`);
        const orderBtn = document.createElement('a');
        orderBtn.href = `https://wa.me/919748661857?text=${encodedMsg}`;
        orderBtn.target = '_blank';
        orderBtn.className = 'hidden sm:flex items-center justify-center w-8 h-8 rounded-full bg-white/5 text-gray-400 group-hover:bg-[#25D366] group-hover:text-white transition-all transform group-hover:scale-110';
        orderBtn.innerHTML = '<i data-lucide="message-circle" class="w-4 h-4"></i>';
        
        actionDiv.appendChild(priceText);
        actionDiv.appendChild(orderBtn);
        
        itemDiv.appendChild(nameDiv);
        itemDiv.appendChild(actionDiv);
        container.appendChild(itemDiv);
    });
    
    lucide.createIcons();
    
    gsap.fromTo(container.children, 
        { opacity: 0, x: -10 },
        { opacity: 1, x: 0, duration: 0.4, stagger: 0.05, ease: "power2.out" }
    );
}

async function loadReviewsData() {
    try {
        const response = await fetch('reviews_data.json');
        const data = await response.json();
        const container = document.getElementById('reviews_container');
        
        data.forEach(review => {
            const card = document.createElement('div');
            card.className = 'glass-card p-6 rounded-2xl flex flex-col justify-between';
            
            let starsHtml = '';
            for(let i=0; i<5; i++) {
                if(i < review.rating) {
                    starsHtml += '<i data-lucide="star" class="w-4 h-4 fill-gold-400 text-gold-400"></i>';
                } else {
                    starsHtml += '<i data-lucide="star" class="w-4 h-4 text-gray-600"></i>';
                }
            }
            
            card.innerHTML = `
                <div>
                    <div class="flex gap-1 mb-4">${starsHtml}</div>
                    <p class="text-gray-300 italic text-sm leading-relaxed mb-6">"${review.text}"</p>
                </div>
                <div class="flex items-center gap-3 border-t border-white/10 pt-4 mt-auto">
                    <div class="w-8 h-8 rounded-full bg-gradient-to-br from-gold-400 to-maroon-800 flex items-center justify-center text-white text-xs font-bold">
                        ${review.author.charAt(0)}
                    </div>
                    <span class="text-white text-sm font-medium">${review.author}</span>
                </div>
            `;
            container.appendChild(card);
        });
        
        lucide.createIcons();
    } catch (error) {
        console.error("Failed to load reviews data", error);
    }
}
