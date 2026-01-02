document.addEventListener('DOMContentLoaded', function() {
    var contactWrapper = document.getElementById('contactWrapper');
    var toggleBtn = document.getElementById('toggleBtn');
    if (toggleBtn && contactWrapper) {
        toggleBtn.addEventListener('click', function() {
            contactWrapper.classList.toggle('active');
        });
    }
});