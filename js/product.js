document.addEventListener('DOMContentLoaded', function() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const productCategories = document.querySelectorAll('.product-category');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            tabButtons.forEach(btn => btn.classList.remove('active'));
            productCategories.forEach(category => category.classList.remove('active'));
            
            button.classList.add('active');
            
            const targetCategory = button.getAttribute('data-target');
            document.getElementById(targetCategory).classList.add('active');
        });
    });
    
    const productCards = document.querySelectorAll('.product-card');
    
    productCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            const image = card.querySelector('img');
            if (image) {
                image.style.transform = 'scale(1.05)';
            }
        });
        
        card.addEventListener('mouseleave', () => {
            const image = card.querySelector('img');
            if (image) {
                image.style.transform = 'scale(1)';
            }
        });
    });
});