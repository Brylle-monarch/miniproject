document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    mobileMenuBtn.addEventListener('click', function() {
        navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
    });

    // Workout category selection
    const categoryBtns = document.querySelectorAll('.category-btn');
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            categoryBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // Add to cart functionality
    const addToCartBtns = document.querySelectorAll('.add-to-cart');
    const cartCount = document.querySelector('.cart-count');
    let count = 3;

    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            count++;
            cartCount.textContent = count;
            this.textContent = 'Added!';
            this.style.background = 'var(--secondary)';
            this.style.color = 'var(--dark)';

            setTimeout(() => {
                this.textContent = 'Add to Cart';
                this.style.background = 'var(--primary)';
                this.style.color = 'white';
            }, 1500);
        });
    });

    // Sign In Modal
    const signinBtn = document.querySelector('.btn-signin');
    const modal = document.getElementById('signin-modal');
    const closeBtn = document.querySelector('.modal .close');

    if (signinBtn && modal) {
        // Open modal
        signinBtn.addEventListener('click', function(e) {
            e.preventDefault();
            modal.style.display = 'flex';
        });

        // Close modal
        closeBtn.addEventListener('click', function() {
            modal.style.display = 'none';
        });

        // Close when clicking outside
        window.addEventListener('click', function(e) {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });

        // Form submission
        const signinForm = document.getElementById('signin-form');
        if (signinForm) {
            signinForm.addEventListener('submit', function(e) {
                e.preventDefault();
                const email = document.getElementById('email').value;
                const password = document.getElementById('password').value;
                
                // Simple validation
                if (email && password) {
                    alert('Sign In successful!\nWelcome to PowerFit!');
                    modal.style.display = 'none';
                    // Reset form
                    signinForm.reset();
                } else {
                    alert('Please fill in all fields.');
                }
            });
        }
    }
});