const form = document.querySelector('#contact-form');
const fields = [...form.querySelectorAll('input, textarea')];
const statusText = form.querySelector('#form-status');
form.noValidate = true;
form.querySelector('button').disabled = false;

const validate = field => {
  const value = field.value.trim();
  let error = '';
  if (!value) error = '필수 항목입니다. 내용을 입력해 주세요.';
  else if (field.type === 'email' && (field.validity.typeMismatch || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value))) {
    error = '이메일 형식을 확인해 주세요. 예: name@example.com';
  }
  field.setAttribute('aria-invalid', String(Boolean(error)));
  document.getElementById(field.id + '-error').textContent = error;
  return !error;
};
fields.forEach(field => field.addEventListener('input', () => {
  statusText.textContent = '';
  validate(field);
}));
form.addEventListener('submit', event => {
  event.preventDefault();
  const invalid = fields.filter(field => !validate(field));
  statusText.textContent = invalid.length ? '' : '입력 확인이 완료되었습니다. 이메일은 발송되지 않았습니다.';
  invalid[0]?.focus();
});
