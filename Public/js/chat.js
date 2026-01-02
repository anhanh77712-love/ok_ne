document.addEventListener('DOMContentLoaded', function() {
    const contactWrapper = document.getElementById('contactWrapper');
    const toggleBtn = document.getElementById('toggleBtn');

    if (toggleBtn && contactWrapper) {
        toggleBtn.addEventListener('click', function(e) {
            contactWrapper.classList.toggle('active');
        });

        // Click ra ngoài để đóng menu
        document.addEventListener('click', function(event) {
            if (!contactWrapper.contains(event.target)) {
                contactWrapper.classList.remove('active');
            }
        });
    }
});