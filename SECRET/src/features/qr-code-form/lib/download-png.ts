// Сторона картинки в пикселях: хватает для печати 15 на 15 см
const PNG_SIZE = 2000;

// Сохраняет рисунок SVG файлом PNG: его примет любая типография и любой принтер
export const downloadPng = async (svg: SVGSVGElement, fileName: string) => {
  const source = URL.createObjectURL(
    new Blob([new XMLSerializer().serializeToString(svg)], { type: "image/svg+xml;charset=utf-8" }),
  );
  const image = new Image(PNG_SIZE, PNG_SIZE);
  image.src = source;
  await image.decode();

  const canvas = document.createElement("canvas");
  canvas.width = PNG_SIZE;
  canvas.height = PNG_SIZE;
  canvas.getContext("2d")?.drawImage(image, 0, 0, PNG_SIZE, PNG_SIZE);
  URL.revokeObjectURL(source);

  const link = document.createElement("a");
  link.href = canvas.toDataURL("image/png");
  link.download = `${fileName}.png`;
  link.click();
};
