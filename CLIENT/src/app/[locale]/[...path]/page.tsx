import { notFound } from "next/navigation";

// Любой адрес, для которого нет своей страницы
const UnknownPage = () => notFound();

export default UnknownPage;
