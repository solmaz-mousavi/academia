export const phonePattern : RegExp = /^[+]?[(]?[0-9]{3}[)]?[-s.]?[0-9]{3}[-s.]?[0-9]{4,6}$/;
export const passwordPattern : RegExp = /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$ %^&*-]).{8,}$/;
export const emailPattern : RegExp = /[^@ \t\r\n]+@[^@ \t\r\n]+.[^@ \t\r\n]+/;
