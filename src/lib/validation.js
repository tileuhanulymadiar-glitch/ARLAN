export function validate(form) {
  const errors = {}
  if (
    !/^\p{L}[\p{L}’'-]*(?:\s+\p{L}[\p{L}’'-]*)+$/u.test(form.name.trim()) ||
    form.name.trim().length < 5
  )
    errors.name = 'Укажите фамилию и имя буквами, через пробел.'
  if (
    !/^\+?[\d ()-]+$/.test(form.phone.trim()) ||
    !/^(7|8)\d{10}$/.test(form.phone.replace(/\D/g, ''))
  )
    errors.phone = 'Введите 11 цифр, начиная с +7 или 8.'
  if (!/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>.]{2,}$/u.test(form.email.trim()))
    errors.email = 'Введите адрес вида name@example.com.'
  if (
    !form.pickup &&
    (form.address.trim().length < 8 || !/\p{L}/u.test(form.address) || !/\d/.test(form.address))
  )
    errors.address = 'Укажите город, улицу и номер дома.'
  return errors
}
