// Podstawowe dane portalu. Zmiana tutaj zmienia całą stronę.
export const portal = {
  nazwa: "Komprachcice.com",
  domena: "https://komprachcice.com",
  telefon: "731 550 393",
  telefonLink: "+48731550393",
  wlasciciel: "Kombuczka Sp. z o.o.",
  // Adres działa dopiero po założeniu przekierowania w cyber_Folks. Puste = nie pokazujemy go na stronie.
  mail: "",
  // Adres formularza zapisu z MailerLite. Puste = zamiast pola na adres jest informacja, że zapisy ruszą wkrótce.
  newsletter: "",
};
// PODGLAD=1 pokazuje pole newslettera i adres e-mail, zanim zaczną działać.
export const podglad = process.env.PODGLAD === "1";
export const mail = portal.mail || (podglad ? "kontakt@komprachcice.com" : "");
