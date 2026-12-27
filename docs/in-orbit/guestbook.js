const guestbookForm = document.querySelector('#guestbook-form');
const guestbookMessage = guestbookForm.elements.message;
const guestbookCount = document.querySelector('#guestbook-count');
const guestbookList = document.querySelector('#guestbook-list');
const guestbookStatus = document.querySelector('#guestbook-status');

guestbookMessage.addEventListener('input', () => {
  guestbookCount.textContent = guestbookMessage.value.length + ' / 150';
});

guestbookForm.addEventListener('submit', event => {
  event.preventDefault();
  const name = guestbookForm.elements.name.value.trim();
  const message = guestbookMessage.value.trim();
  if (!name || !message) {
    guestbookStatus.textContent = '請填寫姓名與留言內容。';
    return;
  }
  const entry = document.createElement('article');
  const author = document.createElement('strong');
  const text = document.createElement('p');
  author.textContent = name;
  text.textContent = message;
  entry.append(author, text);
  document.querySelector('#guestbook-empty')?.remove();
  guestbookList.prepend(entry);
  guestbookForm.reset();
  guestbookCount.textContent = '0 / 150';
  guestbookStatus.textContent = '留言已顯示在下方。';
});
