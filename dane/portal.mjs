// Podstawowe dane portalu. Zmiana tutaj zmienia całą stronę.
export const portal = {
  nazwa: "Komprachcice.com",
  domena: "https://komprachcice.com",
  telefon: "731 550 393",
  telefonLink: "+48731550393",
  wlasciciel: "Kombuczka Sp. z o.o.",
  // Przekierowanie zakłada się w cyber_Folks. Puste = nie pokazujemy adresu na stronie.
  mail: "kontakt@komprachcice.com",
  // Adres formularza zapisu z MailerLite. Puste = zamiast pola na adres jest informacja, że zapisy ruszą wkrótce.
  newsletter: "https://assets.mailerlite.com/jsonp/2895211/forms/208303278705870026/subscribe",
};
// PODGLAD=1 pokazuje pole newslettera, zanim zacznie działać.
export const podglad = process.env.PODGLAD === "1";
export const mail = portal.mail;
