export function getPublicAvatar(id) {
  return `/assets/images/avatars/avatar${String(id).padStart(2, '0')}.svg`;
}
