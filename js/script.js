document.addEventListener('DOMContentLoaded', () => {
    const downloadBtn = document.getElementById('downloadBtn');
    const downloadModal = document.getElementById('downloadModal');
    const closeModal = document.getElementById('closeModal');
    const loadingState = document.getElementById('loadingState');
    const successState = document.getElementById('successState');

    // Simulate Download Process
    downloadBtn.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Show Modal
        downloadModal.classList.add('active');
        loadingState.style.display = 'block';
        successState.style.display = 'none';

        // Simulate preparation time
        setTimeout(() => {
            loadingState.style.display = 'none';
            successState.style.display = 'block';
            
            // Trigger actual download here if we had a link
            console.log("Download triggered for Lumira_OS_v2.4.0_macOS.dmg");
        }, 2500);
    });

    // Close Modal
    closeModal.addEventListener('click', () => {
        downloadModal.classList.remove('active');
    });

    // Close on overlay click
    downloadModal.addEventListener('click', (e) => {
        if (e.target === downloadModal) {
            downloadModal.classList.remove('active');
        }
    });

    // Platform icon hover effects (simple visual feedback)
    const platformIcons = document.querySelectorAll('.platform-icon');
    platformIcons.forEach(icon => {
        icon.addEventListener('click', () => {
            const platform = icon.getAttribute('title');
            alert(`Lumira for ${platform} is coming soon! Only macOS is available in this preview.`);
        });
    });

    // Add some parallax effect to blobs
    document.addEventListener('mousemove', (e) => {
        const x = e.clientX / window.innerWidth;
        const y = e.clientY / window.innerHeight;
        
        const blob1 = document.querySelector('.blob-1');
        const blob2 = document.querySelector('.blob-2');
        
        blob1.style.transform = `translate(${x * 50}px, ${y * 50}px)`;
        blob2.style.transform = `translate(${x * -50}px, ${y * -50}px)`;
    });
});
