import { useState } from "react";
import Form from "./components/Form/Form";
import Table from "./components/Table/Table";
import type { Item } from "./components/TableItem/TableItem";
import { formatDate } from "./utils/formatDate";
import sortDates from "./utils/sortDate";

const App = () => {
  const [form, setForm] = useState<Item>({ date: null, distance: "" });
  const [items, setItems] = useState<Item[]>([]);

  const handleInputChange = (currentForm: Item) => {
    setForm(currentForm);
  };

  const handleSubmit = (newForm: Item) => {
    if (!newForm.date || newForm.distance === "") {
      setForm(newForm);
      return;
    }

    const newItems = createNewItems(newForm);
    setItems(newItems);
    setForm({ date: null, distance: "" });
  };

  const createNewItems = (newForm: Item) => {
    let newItems: Item[] = [];
    const distance = (+newForm.distance).toFixed(1);

    if (items.length) {
      const idx = items.findIndex(
        (el) => formatDate(el.date) === formatDate(newForm.date)
      );
      if (idx === -1) {
        newItems = [...items, { ...newForm, distance }];
        const validItems = newItems.filter((item) => item.date !== null) as {
          date: Date;
          distance: string;
        }[];
        sortDates(validItems);
        newItems = validItems;
      } else {
        newItems = items.map((item, index) => {
          if (index === idx) {
            item.distance = (Number(item.distance) + Number(distance)).toFixed(
              1
            ); // округление distance при сложении
          }
          return item;
        });
      }
    } else {
      newItems = [{ ...newForm, distance }];
    }

    return newItems;
  };

  const handleEditItem = (item: Item) => {
    setItems(
      items.filter((el) => formatDate(el.date) !== formatDate(item.date))
    ); // ререндер (состояние items) -> фильтруем
    setForm(item); // ререндер (состояние form) -> перекидываем данные элемента в форму
  };

  const handleRemoveItem = (item: Item) => {
    setItems(
      items.filter((el) => formatDate(el.date) !== formatDate(item.date))
    ); // ререндер (состояние items) -> фильтруем массив
  };

  return (
    <>
      <Form
        form={form}
        onInputChange={handleInputChange}
        onSubmit={handleSubmit}
      />
      <Table
        items={items}
        onEdit={handleEditItem}
        onRemove={handleRemoveItem}
      />
    </>
  );
};

export default App;
