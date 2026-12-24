// Ссылку на оплату добавлять только после проверки товара и выдачи в боте.
// Сумму и срок действия проверяет продавец в боте независимо от страницы.
window.offer = {
  starts: '2026-12-25T00:00:00+03:00',
  until: '2027-01-06T00:00:00+03:00',
  bot: 'https://t.me/TatevProfbuh_bot',
  products: {
    solo: {name:'AI-Практик', rub:14900, months:6, modules:[1,2,3,4], bonuses:[1,2], checkout:''},
    max: {name:'AI-Практик + 1С', rub:24900, months:6, modules:[1,2,3,4,5], bonuses:[1,2,3], checkout:''}
  }
};
