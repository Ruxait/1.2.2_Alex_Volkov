import { Car } from '../cars.const';
import CarRow from './CarRow';

interface CarsTableProps {
  cars: Car[];
}

function TableCars({ cars }: CarsTableProps) {
  return (
    <table className="cars">
      <tr>
        <th>Марка</th>
        <th>Цена</th>
        <th>Год</th>
        <th>Цвет</th>
        <th>Заказать</th>
      </tr>
      {cars.map((car) => (
        <CarRow key={car.brand + car.model} car={car} />
      ))}
    </table>
  );
}

export default TableCars;