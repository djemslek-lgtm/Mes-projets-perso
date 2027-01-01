
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

// Gestion du menu de navigation
menuButton.addEventListener('click', () => {
    const open = nav.classList.toggle('open');

    menuButton.setAttribute('aria-expanded', String(open));
});

// Fermeture du menu après clic sur un lien
nav.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
        nav.classList.remove('open');
        menuButton.setAttribute('aria-expanded', 'false');
    });
});

// Récupération des éléments du formulaire
const tabs = document.querySelectorAll('.form-tab');
const eventField = document.getElementById('event-field');
const budgetField = document.getElementById('budget-field');
const peopleField = document.getElementById('people-field');
const kind = document.getElementById('booking-kind');
const subject = document.getElementById('mail-subject');

// Gestion des onglets du formulaire
tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
        tabs.forEach((t) => t.classList.remove('active'));

        tab.classList.add('active');

        const reception = tab.dataset.kind === 'reception';

        eventField.classList.toggle('hidden', !reception);
        budgetField.classList.toggle('hidden', !reception);

        peopleField.querySelector('input').name = reception
            ? 'Nombre de participants'
            : 'Nombre de personnes';

        kind.value = reception
            ? 'Demande de réservation de salle de réception'
            : 'Réservation de table';

        subject.value = reception
            ? 'Demande de devis - salle de réception'
            : 'Demande de réservation - table';
    });
});

// Définition de la date minimale de réservation
const dateInput = document.querySelector('input[type="date"]');
const today = new Date();

dateInput.min = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().slice(0, 10);

// Mise à jour automatique de l'année dans le footer
document.getElementById('year').textContent = new Date().getFullYear();
