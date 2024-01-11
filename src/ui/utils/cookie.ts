
export function setCookie(name: string, value: string, endAtUnix: number) {
  const nowUnix: number = Date.now() / 1000 / 1000;
  const expires = "; max-age=" + (endAtUnix - nowUnix).toString();
  document.cookie = name + "=" + (value || "") + expires + "; path=/";
}