import { useState } from 'react';
import { validateProfile } from './profile.validation.js';

export default function useProfileForm(initial, onSave) {
  const [name, setName] = useState(initial.name || '');
  const [color, setColor] = useState(initial.color || '#8f7ba6');
  const [avatar, setAvatar] = useState(initial.avatar || '');
  const [error, setError] = useState('');

  function handleFileChange(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setAvatar(String(reader.result));
    reader.readAsDataURL(file);
  }

  function handleSubmit(event) {
    event.preventDefault();
    const errors = validateProfile({ name });
    setError(errors.name || '');
    if (!errors.name) onSave({ name: name.trim(), color, avatar });
  }

  return { name, setName, color, setColor, avatar, error, handleFileChange, handleSubmit };
}
