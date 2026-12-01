// Номер WhatsApp в международном формате без знака +.
const WHATSAPP_NUMBER = '77752053850';

function sendWhatsApp(product = '') {
  const message = product
    ? `Здравствуйте! Меня интересует ${product}. Подскажите, пожалуйста, подробности и условия заказа.`
    : 'Здравствуйте! Хочу узнать подробнее о вашей мебели и условиях заказа.';
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
}

// Фильтрация товаров по категориям.
document.querySelectorAll('.filter').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.filter').forEach(item => item.classList.remove('active'));
    button.classList.add('active');
    const category = button.dataset.filter;
    document.querySelectorAll('.product').forEach(card => {
      card.style.display = category === 'all' || card.dataset.category === category ? '' : 'none';
    });
  });
});

// Заказ выбранной модели.
document.querySelectorAll('.order').forEach(button => {
  button.addEventListener('click', () => sendWhatsApp(button.dataset.product));
});

// Все общие ссылки WhatsApp.
document.querySelectorAll('.whatsapp-link').forEach(link => {
  link.addEventListener('click', event => {
    event.preventDefault();
    sendWhatsApp();
  });
});

// Выпадающее меню на телефонах.
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');
menuToggle.addEventListener('click', () => navMenu.classList.toggle('open'));
navMenu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => navMenu.classList.remove('open')));
