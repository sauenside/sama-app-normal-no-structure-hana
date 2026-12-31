// «+7 (700) 111-22-33» → «+77001112233»
export const toCallUrl = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;

// Только цифры и с кодом страны: «8 (727) 123-45-67» → «77271234567»
export const toFullNumber = (phone: string) => phone.replace(/\D/g, "").replace(/^8(?=\d{10}$)/, "7");

// Чат, в котором сообщение уже набрано
export const toWhatsappUrl = (phone: string, text: string) =>
  `https://wa.me/${toFullNumber(phone)}?text=${encodeURIComponent(text)}`;
