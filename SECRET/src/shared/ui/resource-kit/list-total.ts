type ListQuery = {
  data: { pages: { total: number }[] } | undefined;
  isPlaceholderData: boolean;
};

// Сколько записей нашлось. Пока показаны прежние строки, их число к новому поиску не относится
export const listTotal = ({ data, isPlaceholderData }: ListQuery) =>
  isPlaceholderData ? undefined : data?.pages[0]?.total;
