import TableItem from "../TableItem/TableItem";
import type { Item } from "../TableItem/TableItem";
import { formatDate } from "../../utils/formatDate";
import "./table.css";

interface TableProps {
  items: Item[];
  onEdit: (item: Item) => void;
  onRemove: (item: Item) => void;
}

const Table = ({ items, onEdit, onRemove }: TableProps) => {
  const tableItems = items.map((item) => (
    <TableItem
      key={formatDate(item.date)}
      item={item}
      onEdit={onEdit}
      onRemove={onRemove}
    />
  ));

  return (
    <div className="table">
      <ul className="table__titles">
        <li className="table__title-item">Дата (ДД.ММ.ГГ.)</li>
        <li className="table__title-item">Расстояние</li>
        <li className="table__title-item">Действия</li>
      </ul>
      <ul className="table__info-list">{tableItems}</ul>
    </div>
  );
};

export default Table;
