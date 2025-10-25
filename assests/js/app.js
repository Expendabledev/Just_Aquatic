
        // Navbar scroll effect
        window.addEventListener('scroll', () => {
            const navbar = document.getElementById('navbar');
            if (window.scrollY > 100) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });

        // Smooth scroll for navigation links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth'
                    });
                }
            });
        });
         // Menu tabs functionality
        const tabBtns = document.querySelectorAll('.tab-btn');
        const menuCategories = document.querySelectorAll('.menu-category');

        tabBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remove active class from all buttons
                tabBtns.forEach(b => b.classList.remove('active'));
                // Add active class to clicked button
                btn.classList.add('active');

                const category = btn.getAttribute('data-category');

                // Hide all categories
                menuCategories.forEach(cat => cat.classList.remove('active'));

                if (category === 'all') {
                    // Show all items
                    const allCategory = document.getElementById('all');
                    const seafoodItems = document.getElementById('seafood').innerHTML;
                    const nigerianItems = document.getElementById('nigerian').innerHTML;
                    allCategory.innerHTML = seafoodItems + nigerianItems;
                    allCategory.classList.add('active');
                } else {
                    // Show specific category
                    document.getElementById(category).classList.add('active');
                }
            });
        });