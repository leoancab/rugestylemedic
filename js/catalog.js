(() => {
    const cards = [...document.querySelectorAll('.catalog-card')];
    const count = document.getElementById('catalog-count');
    const resultsLabel = document.getElementById('results-label');
    const emptyState = document.getElementById('catalog-empty');
    const clearButton = document.getElementById('clear-filters');
    const year = document.getElementById('year');

    if (year) year.textContent = new Date().getFullYear();

    const params = new URLSearchParams(window.location.search);
    const initialGender = ['mujer', 'hombre'].includes(params.get('genero')) ? params.get('genero') : 'all';
    const initialCategory = ['scrubs', 'mandiles'].includes(params.get('categoria')) ? params.get('categoria') : 'all';
    const genderInput = document.querySelector(`input[name="gender"][value="${initialGender}"]`);
    const categoryInput = document.querySelector(`input[name="category"][value="${initialCategory}"]`);
    if (genderInput) genderInput.checked = true;
    if (categoryInput) categoryInput.checked = true;

    const selected = (name) => document.querySelector(`input[name="${name}"]:checked`)?.value || 'all';

    function applyFilters() {
        const gender = selected('gender');
        const category = selected('category');
        let visible = 0;

        cards.forEach((card) => {
            const matchesGender = gender === 'all' || card.dataset.gender === gender;
            const matchesCategory = category === 'all' || card.dataset.category === category;
            const show = matchesGender && matchesCategory;
            card.hidden = !show;
            if (show) visible++;
        });

        count.textContent = visible;
        emptyState.hidden = visible !== 0;
        const genderText = gender === 'all' ? '' : gender === 'mujer' ? 'Mujer' : 'Hombre';
        const categoryText = category === 'all' ? '' : category === 'scrubs' ? 'Scrubs' : 'Mandiles';
        const label = [genderText, categoryText].filter(Boolean).join(' · ');
        resultsLabel.textContent = label || 'Todos los productos';

        const next = new URL(window.location.href);
        gender === 'all' ? next.searchParams.delete('genero') : next.searchParams.set('genero', gender);
        category === 'all' ? next.searchParams.delete('categoria') : next.searchParams.set('categoria', category);
        window.history.replaceState({}, '', next);
    }

    document.querySelectorAll('input[name="gender"], input[name="category"]').forEach((input) => {
        input.addEventListener('change', applyFilters);
    });

    clearButton?.addEventListener('click', () => {
        document.querySelector('input[name="gender"][value="all"]').checked = true;
        document.querySelector('input[name="category"][value="all"]').checked = true;
        applyFilters();
    });

    applyFilters();
})();
