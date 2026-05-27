// antigravity.js
document.addEventListener('DOMContentLoaded', () => {
    // Wait a brief moment for layout to settle before applying zero gravity
    setTimeout(() => {
        const elementsToFloat = [
            document.querySelector('.header'),
            document.querySelector('.progress-container'),
            document.querySelector('.card')
        ].filter(el => el !== null);

        elementsToFloat.forEach(el => {
            // Get initial position
            const rect = el.getBoundingClientRect();
            
            // Set fixed dimensions so they don't collapse when detached
            el.style.width = `${rect.width}px`;
            
            // Position absolutely
            el.style.position = 'fixed';
            el.style.top = `${rect.top}px`;
            el.style.left = `${rect.left}px`;
            el.style.margin = '0';
            el.style.zIndex = '100';
            
            // Assign gentle physics properties (slow floating in space)
            el.physics = {
                x: rect.left,
                y: rect.top,
                vx: (Math.random() - 0.5) * 1.5,
                vy: (Math.random() - 0.5) * 1.5,
                angle: 0,
                vAngle: (Math.random() - 0.5) * 0.2
            };
        });

        function updatePhysics() {
            elementsToFloat.forEach(el => {
                const p = el.physics;
                const rect = el.getBoundingClientRect();
                
                p.x += p.vx;
                p.y += p.vy;
                p.angle += p.vAngle;

                // Bounce off edges smoothly
                if (p.x <= 0 || p.x + rect.width >= window.innerWidth) {
                    p.vx *= -1;
                    p.vAngle = (Math.random() - 0.5) * 0.5;
                }
                if (p.y <= 0 || p.y + rect.height >= window.innerHeight) {
                    p.vy *= -1;
                    p.vAngle = (Math.random() - 0.5) * 0.5;
                }

                // Apply transform relative to the fixed top/left anchor
                const anchorX = parseFloat(el.style.left) || 0;
                const anchorY = parseFloat(el.style.top) || 0;
                
                el.style.transform = `translate(${p.x - anchorX}px, ${p.y - anchorY}px) rotate(${p.angle}deg)`;
            });

            requestAnimationFrame(updatePhysics);
        }

        // Start the zero-gravity simulation
        updatePhysics();
        
    }, 1500); // 1.5 second delay
});
