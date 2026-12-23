export function validateProfile(values) {
  return values.name.trim() ? {} : { name: 'Enter a display name.' };
}
