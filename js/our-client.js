        // Client data with 5 items
        const clients = [
            { name: "", logo: "https://ik.imagekit.io/txxt/brands/txxt_svWTLQKzs.webp" },
            { name: "", logo: "https://ik.imagekit.io/txxt/brands/txxt_PsrAvB5c5.webp" },
            { name: "", logo: "https://ik.imagekit.io/txxt/brands/txxt_A6Bwmz4gR8.webp" },
            { name: "", logo: "https://ik.imagekit.io/txxt/brands/txxt_Z2OxSLyJS.webp" },
            { name: "", logo: "https://ik.imagekit.io/txxt/brands/txxt_TTOMpOGWt.webp" },
        ];

        // Function to render client cards (doubled for seamless looping)
        function renderClients() {
            const grid = document.getElementById('clients-grid');
            // Render clients twice for seamless scrolling
            [...clients, ...clients].forEach(client => {
                const card = document.createElement('div');
                card.className = 'client-card';
                card.innerHTML = `
                    <img src="${client.logo}" alt="${client.name || 'Client'} Logo" loading="lazy" onerror="this.src='https://via.placeholder.com/150?text=Logo+Not+Found'">
                    <p>${client.name}</p>
                `;
                grid.appendChild(card);
            });
        }

        // Auto-scroll functionality
        function autoScroll() {
            const grid = document.getElementById('clients-grid');
            let scrollPosition = 0;
            let direction = 1; // 1 for right, -1 for left
            const speed = 1; // Pixels per frame
            const maxScroll = grid.scrollWidth / 2; // Half the width due to duplicated content

            function scroll() {
                scrollPosition += speed * direction;
                
                // Reset to start for seamless loop
                if (scrollPosition >= maxScroll) {
                    scrollPosition = 0;
                } else if (scrollPosition <= 0) {
                    scrollPosition = maxScroll - 1;
                }

                grid.scrollLeft = scrollPosition;
                requestAnimationFrame(scroll);
            }

            // Pause scrolling on hover
            grid.addEventListener('mouseenter', () => cancelAnimationFrame(scroll));
            grid.addEventListener('mouseleave', () => requestAnimationFrame(scroll));

            requestAnimationFrame(scroll);
        }

        // Initialize on page load
        document.addEventListener('DOMContentLoaded', () => {
            renderClients();
            autoScroll();
        });