import clsx from "clsx";

// Линия дерева в потоке сетки: верхняя половина рисует ├ или └, нижняя ведёт к следующей подкатегории
export const TreeGuide = ({ isLast }: { isLast: boolean }) => (
  <div className={clsx("tree-guide", isLast && "is-last")}>
    <div className="tree-guide-top" />
    <div className="tree-guide-bottom" />
  </div>
);
