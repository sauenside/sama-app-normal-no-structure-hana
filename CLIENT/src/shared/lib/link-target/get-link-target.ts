// Чужой сайт открывается рядом, а звонок и письмо — в своих программах
export const getLinkTarget = (href: string) => (href.startsWith("http") ? "_blank" : undefined);
