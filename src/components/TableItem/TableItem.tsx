import edit from "../../assets/edit_icon.svg";
import remove from "../../assets/remove_icon.svg";
import { formatDate } from "../../utils/formatDate";
import "./tableItem.css";

export type Item = {
  date: Date | null;
  distance: string;
};

interface TableItemsProps {
  item: Item;
  onEdit: (item: Item) => void;
  onRemove: (item: Item) => void;
}

const TableItem = ({ item, onEdit, onRemove }: TableItemsProps) => {
  return (
    <li className="table__info">
      <div className="tabli__info-date">{formatDate(item.date)}</div>
      <div className="table__info-distance">{item.distance}</div>
      <div className="table__info-change">
        <img
          src={edit}
          className="table__info-edit"
          alt="edit"
          onClick={() => onEdit(item)}
        />
        <img
          src={remove}
          className="table__info-remove"
          alt="remove"
          onClick={() => onRemove(item)}
        />
      </div>
    </li>
  );
};

export default TableItem;
