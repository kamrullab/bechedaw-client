import {
  Laptop,
  Sofa,
  Shirt,
  Bike,
  Book,
  Microwave,
  Boxes,
} from "lucide-react";
export default function Categories({ cats }) {
  return (
    <>
      <h2>Popular categories</h2>
      <div className="cats">
        {cats.map(({ name }, i) => {
          const Icon = [Laptop, Sofa, Shirt, Bike, Book, Microwave][i] || Boxes;
          return (
            <a key={name} href={"/browse?category=" + encodeURIComponent(name)}>
              <Icon />
              {name}
            </a>
          );
        })}
      </div>
    </>
  );
}
