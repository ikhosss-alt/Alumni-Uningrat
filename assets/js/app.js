document.addEventListener('DOMContentLoaded', () => {
    const menuButton = document.querySelector('[data-menu-toggle]');
    const navigation = document.querySelector('[data-site-nav]');

    if (menuButton && navigation) {
        menuButton.addEventListener('click', () => navigation.classList.toggle('open'));
    }

    document.querySelectorAll('[data-confirm]').forEach((form) => {
        form.addEventListener('submit', (event) => {
            const message = form.getAttribute('data-confirm') || 'Lanjutkan aksi ini?';
            if (!window.confirm(message)) {
                event.preventDefault();
            }
        });
    });

    const searchInput = document.querySelector('[data-table-search]');
    const table = document.querySelector('[data-alumni-table]');

    if (searchInput && table) {
        searchInput.addEventListener('input', () => {
            const keyword = searchInput.value.toLowerCase();
            table.querySelectorAll('tbody tr').forEach((row) => {
                row.hidden = !row.textContent.toLowerCase().includes(keyword);
            });
        });
    }

    document.querySelectorAll('[data-print]').forEach((button) => {
        button.addEventListener('click', () => window.print());
    });

    const employmentSelect = document.querySelector('[data-employment-status]');
    if (employmentSelect) {
        const toggleEmploymentFields = () => {
            const disabled = employmentSelect.value === 'Belum Bekerja';
            ['company', 'position', 'field', 'salary'].forEach((name) => {
                const field = document.querySelector(`[name="${name}"]`);
                if (field) {
                    field.disabled = disabled;
                    if (disabled) {
                        field.value = '';
                    }
                }
            });
        };

        employmentSelect.addEventListener('change', toggleEmploymentFields);
        toggleEmploymentFields();
    }
});
