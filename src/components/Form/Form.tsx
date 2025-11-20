import type { Item } from "../TableItem/TableItem";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import "./form.css";

interface FormProps {
  form: Item;
  onInputChange: (currentForm: Item) => void;
  onSubmit: (newForm: Item) => void;
}

const Form = ({ form, onInputChange, onSubmit }: FormProps) => {
  const changeInput = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    const updatedForm = { ...form, [name]: value.trim() };
    onInputChange(updatedForm);
  };

  const changeDate = (date: Date | null): void => {
    onInputChange({ ...form, date });
  };

  const submitForm = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    checkForm();
  };

  const checkForm = () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (!form.date) {
      onSubmit({ ...form, date: null });
      return;
    }

    if (form.date > today) {
      onSubmit({ ...form, date: null });
      return;
    }

    if (
      !form.distance ||
      isNaN(Number(form.distance)) ||
      Number(form.distance) <= 0
    ) {
      onSubmit({ ...form, distance: "" });
      return;
    }

    onSubmit({ ...form }); // все проверки пройдены
  };

  return (
    <form className="form" onSubmit={submitForm}>
      <div className="form__info form__date">
        <label htmlFor="date" className="form__date-label">
          Дата (ДД.ММ.ГГ):
        </label>
        <DatePicker
          id="date"
          selected={form.date}
          onChange={changeDate}
          dateFormat="dd.MM.yy"
          placeholderText="Выберите нужную дату"
          className="form__date-input"
          required
        />
      </div>

      <div className="form__info form__distance">
        <label htmlFor="distance" className="form__distance-label">
          Расстояние:
        </label>
        <input
          id="distance"
          className="form__distance-input"
          type="text"
          maxLength={6}
          placeholder="Пройденное расстояние в км ..."
          required
          name="distance"
          value={form.distance}
          onChange={changeInput}
        />
      </div>

      <button className="form__info form__button" type="submit">
        Добавить
      </button>
    </form>
  );
};

export default Form;
