// Описание страницы для поисковиков (schema.org), на экране его нет.
// «<» заменяем: текст админа с «</script>» иначе закрыл бы тег раньше времени
export const JsonLd = ({ data }: { data: Record<string, unknown> }) => (
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{
      __html: JSON.stringify({ "@context": "https://schema.org", ...data }).replaceAll("<", "\\u003c"),
    }}
  />
);
