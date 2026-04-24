document.addEventListener('DOMContentLoaded', () => {
    // 1. Custom Cursor Glow Effect
    const cursorGlow = document.getElementById('cursorGlow');
    
    document.addEventListener('mousemove', (e) => {
        // Only show custom cursor glow on desktop
        if (window.innerWidth > 768) {
            cursorGlow.style.left = e.clientX + 'px';
            cursorGlow.style.top = e.clientY + 'px';
        }
    });

    // Make glow larger when clicking
    document.addEventListener('mousedown', () => {
        cursorGlow.style.transform = 'translate(-50%, -50%) scale(1.5)';
        cursorGlow.style.background = 'radial-gradient(circle, var(--secondary-glow) 0%, transparent 70%)';
    });

    document.addEventListener('mouseup', () => {
        cursorGlow.style.transform = 'translate(-50%, -50%) scale(1)';
        cursorGlow.style.background = 'radial-gradient(circle, var(--primary-glow) 0%, transparent 70%)';
    });

    // 2. Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 3. Smooth Ripple Effect for Buttons
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            let x = e.clientX - e.target.getBoundingClientRect().left;
            let y = e.clientY - e.target.getBoundingClientRect().top;
            
            let ripples = document.createElement('span');
            ripples.style.left = x + 'px';
            ripples.style.top = y + 'px';
            ripples.classList.add('ripple');
            
            this.appendChild(ripples);
            
            setTimeout(() => {
                ripples.remove();
            }, 600);
        });
    });

    // 4. Initialize Vanilla Tilt for 3D Cards
    // The library is imported via CDN in index.html. We initialize it here.
    if (typeof VanillaTilt !== 'undefined') {
        VanillaTilt.init(document.querySelectorAll(".tilt-card"), {
            max: 15,
            speed: 400,
            glare: true,
            "max-glare": 0.2,
            scale: 1.02
        });
    } else {
        console.warn('VanillaTilt library not loaded.');
    }
});


const marketplaceCards = [
    {
        "id": "new_1",
        "image": "assets/images/card_new_1.jpg",
        "series": "Greed Island A-20",
        "name": "Happiness Passbook",
        "desc": "Store your daily small fortunes. Withdraw them later converted directly into luck!",
        "price": "3.5 ETH",
        "isBid": false
    },
    {
        "id": "new_2",
        "image": "assets/images/card_new_2.jpg",
        "series": "Greed Island A-30",
        "name": "King White Beetle",
        "desc": "A legendary insect that uses special pheromones to command a massive colony.",
        "price": "2.1 ETH",
        "isBid": false
    },
    {
        "id": "new_3",
        "image": "assets/images/card_new_3.jpg",
        "series": "Greed Island B-25",
        "name": "Face Pass",
        "desc": "Grants the bearer absolute access. Present this pass to enter any restricted area.",
        "price": "8.0 ETH",
        "isBid": true
    },
    {
        "id": "new_4",
        "image": "assets/images/card_new_4.jpg",
        "series": "Greed Island D-70",
        "name": "Sight Vision",
        "desc": "Allows you to view all card data belonging to one specific target player.",
        "price": "1.5 ETH",
        "isBid": false
    },
    {
        "id": "new_5",
        "image": "assets/images/card_new_5.jpg",
        "series": "Greed Island F-200",
        "name": "Drift",
        "desc": "Instantly fly to any unvisited city. A must-have spell for fast traversal.",
        "price": "0.4 ETH",
        "isBid": false
    },
    {
        "id": "spell_0",
        "image": "assets/images/greed_island_cards/ICHIBANKUJIHUNTERXHUNTER-GREEDISLAND-IPRIZE-SPELLCARDMASTERELIVECOLLECTIONCompleteSet14Types-10_card_1.webp",
        "series": "Greed Island Collection",
        "name": "Spell Card #1",
        "desc": "An authentic spell card from the legendary Greed Island game.",
        "price": "4.9 ETH",
        "isBid": false
    },
    {
        "id": "spell_1",
        "image": "assets/images/greed_island_cards/ICHIBANKUJIHUNTERXHUNTER-GREEDISLAND-IPRIZE-SPELLCARDMASTERELIVECOLLECTIONCompleteSet14Types-11_card_1.webp",
        "series": "Greed Island Collection",
        "name": "Spell Card #2",
        "desc": "An authentic spell card from the legendary Greed Island game.",
        "price": "3.7 ETH",
        "isBid": false
    },
    {
        "id": "spell_2",
        "image": "assets/images/greed_island_cards/ICHIBANKUJIHUNTERXHUNTER-GREEDISLAND-IPRIZE-SPELLCARDMASTERELIVECOLLECTIONCompleteSet14Types-12_card_1.webp",
        "series": "Greed Island Collection",
        "name": "Spell Card #3",
        "desc": "An authentic spell card from the legendary Greed Island game.",
        "price": "2.4 ETH",
        "isBid": true
    },
    {
        "id": "spell_3",
        "image": "assets/images/greed_island_cards/ICHIBANKUJIHUNTERXHUNTER-GREEDISLAND-IPRIZE-SPELLCARDMASTERELIVECOLLECTIONCompleteSet14Types-13_card_1.webp",
        "series": "Greed Island Collection",
        "name": "Spell Card #4",
        "desc": "An authentic spell card from the legendary Greed Island game.",
        "price": "2.3 ETH",
        "isBid": true
    },
    {
        "id": "spell_4",
        "image": "assets/images/greed_island_cards/ICHIBANKUJIHUNTERXHUNTER-GREEDISLAND-IPRIZE-SPELLCARDMASTERELIVECOLLECTIONCompleteSet14Types-14_card_1.webp",
        "series": "Greed Island Collection",
        "name": "Spell Card #5",
        "desc": "An authentic spell card from the legendary Greed Island game.",
        "price": "3.8 ETH",
        "isBid": true
    },
    {
        "id": "spell_5",
        "image": "assets/images/greed_island_cards/ICHIBANKUJIHUNTERXHUNTER-GREEDISLAND-IPRIZE-SPELLCARDMASTERELIVECOLLECTIONCompleteSet14Types-15_card_1.webp",
        "series": "Greed Island Collection",
        "name": "Spell Card #6",
        "desc": "An authentic spell card from the legendary Greed Island game.",
        "price": "4.1 ETH",
        "isBid": false
    },
    {
        "id": "spell_6",
        "image": "assets/images/greed_island_cards/ICHIBANKUJIHUNTERXHUNTER-GREEDISLAND-IPRIZE-SPELLCARDMASTERELIVECOLLECTIONCompleteSet14Types-2_card_1.webp",
        "series": "Greed Island Collection",
        "name": "Spell Card #7",
        "desc": "An authentic spell card from the legendary Greed Island game.",
        "price": "2.5 ETH",
        "isBid": false
    },
    {
        "id": "spell_7",
        "image": "assets/images/greed_island_cards/ICHIBANKUJIHUNTERXHUNTER-GREEDISLAND-IPRIZE-SPELLCARDMASTERELIVECOLLECTIONCompleteSet14Types-3_card_1.webp",
        "series": "Greed Island Collection",
        "name": "Spell Card #8",
        "desc": "An authentic spell card from the legendary Greed Island game.",
        "price": "1.8 ETH",
        "isBid": false
    },
    {
        "id": "spell_8",
        "image": "assets/images/greed_island_cards/ICHIBANKUJIHUNTERXHUNTER-GREEDISLAND-IPRIZE-SPELLCARDMASTERELIVECOLLECTIONCompleteSet14Types-4_card_1.webp",
        "series": "Greed Island Collection",
        "name": "Spell Card #9",
        "desc": "An authentic spell card from the legendary Greed Island game.",
        "price": "0.4 ETH",
        "isBid": false
    },
    {
        "id": "spell_9",
        "image": "assets/images/greed_island_cards/ICHIBANKUJIHUNTERXHUNTER-GREEDISLAND-IPRIZE-SPELLCARDMASTERELIVECOLLECTIONCompleteSet14Types-5_card_1.webp",
        "series": "Greed Island Collection",
        "name": "Spell Card #10",
        "desc": "An authentic spell card from the legendary Greed Island game.",
        "price": "1.5 ETH",
        "isBid": true
    },
    {
        "id": "spell_10",
        "image": "assets/images/greed_island_cards/ICHIBANKUJIHUNTERXHUNTER-GREEDISLAND-IPRIZE-SPELLCARDMASTERELIVECOLLECTIONCompleteSet14Types-6_card_1.webp",
        "series": "Greed Island Collection",
        "name": "Spell Card #11",
        "desc": "An authentic spell card from the legendary Greed Island game.",
        "price": "0.4 ETH",
        "isBid": false
    },
    {
        "id": "spell_11",
        "image": "assets/images/greed_island_cards/ICHIBANKUJIHUNTERXHUNTER-GREEDISLAND-IPRIZE-SPELLCARDMASTERELIVECOLLECTIONCompleteSet14Types-7_card_1.webp",
        "series": "Greed Island Collection",
        "name": "Spell Card #12",
        "desc": "An authentic spell card from the legendary Greed Island game.",
        "price": "2.9 ETH",
        "isBid": false
    },
    {
        "id": "spell_12",
        "image": "assets/images/greed_island_cards/ICHIBANKUJIHUNTERXHUNTER-GREEDISLAND-IPRIZE-SPELLCARDMASTERELIVECOLLECTIONCompleteSet14Types-8_card_1.webp",
        "series": "Greed Island Collection",
        "name": "Spell Card #13",
        "desc": "An authentic spell card from the legendary Greed Island game.",
        "price": "2.2 ETH",
        "isBid": false
    },
    {
        "id": "spell_13",
        "image": "assets/images/greed_island_cards/ICHIBANKUJIHUNTERXHUNTER-GREEDISLAND-IPRIZE-SPELLCARDMASTERELIVECOLLECTIONCompleteSet14Types-9_card_1.webp",
        "series": "Greed Island Collection",
        "name": "Spell Card #14",
        "desc": "An authentic spell card from the legendary Greed Island game.",
        "price": "3.4 ETH",
        "isBid": true
    }
];

function renderCards() {
    const grid = document.querySelector('.card-grid');
    if (!grid) return;
    
    grid.innerHTML = '';
    
    marketplaceCards.forEach(card => {
        const btnClass = card.isBid ? 'btn-secondary' : 'btn-primary';
        const btnText = card.isBid ? 'Place Bid' : 'Buy Now';
        const priceLabel = card.isBid ? 'Highest Bid' : 'Price';
        
        const html = `
            <div class="market-card tilt-card" data-tilt>
                <div class="card-bg">
                    <img src="assets/images/card-detail-background.png" alt="Card Background">
                </div>
                <div class="card-content">
                    <div class="card-image-container">
                        <img src="${card.image}" alt="${card.name}" class="card-art" style="object-fit: contain;">
                        <div class="card-overlay glass">
                            <button class="btn btn-icon ripple-btn">❤️</button>
                        </div>
                    </div>
                    <div class="card-details">
                        <span class="series">${card.series}</span>
                        <h3>${card.name}</h3>
                        <p style="font-size: 0.8rem; color: var(--text-muted); margin-bottom: 0.5rem; line-height: 1.2;">${card.desc}</p>
                        <div class="card-footer">
                            <div class="price-info">
                                <span>${priceLabel}</span>
                                <h4>${card.price}</h4>
                            </div>
                            <button class="btn btn-small ${btnClass} glow-on-hover">${btnText}</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        grid.insertAdjacentHTML('beforeend', html);
    });
    
    // Re-initialize tilt
    if (typeof VanillaTilt !== 'undefined') {
        VanillaTilt.init(document.querySelectorAll(".tilt-card"), {
            max: 15,
            speed: 400,
            glare: true,
            "max-glare": 0.2,
            scale: 1.02
        });
    }
}

// Call renderCards when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    renderCards();
});
