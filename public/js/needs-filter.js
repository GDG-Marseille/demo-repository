// Filtre des besoins par catégorie (page « Nous soutenir »).
document.addEventListener('DOMContentLoaded', function () {
    var pills = document.querySelectorAll('.pg-pills .filter-pill');
    var cards = document.querySelectorAll('#needs-grid [data-cat]');
    if (!pills.length || !cards.length) return;
    pills.forEach(function (pill) {
        pill.addEventListener('click', function () {
            var filter = pill.dataset.filter;
            pills.forEach(function (p) {
                var active = p === pill;
                p.classList.toggle('active', active);
                p.setAttribute('aria-pressed', String(active));
            });
            cards.forEach(function (card) {
                card.hidden = filter !== 'tous' && card.dataset.cat !== filter;
            });
        });
    });
});
