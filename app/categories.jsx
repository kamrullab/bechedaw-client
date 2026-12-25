import {
  Laptop,
  Sofa,
  Shirt,
  Bike,
  Book,
  Microwave,
  Boxes,
} from "lucide-react";
export default function Categories({ cats, standalone }) {
  return (
    <>
      {standalone ? <h1 className="pageTitle">Popular categories</h1> : <h2>Popular categories</h2>}
      <div className="cats">
        {cats.map(({ name }) => {
          const Icon =
            {
              Electronics: Laptop,
              Furniture: Sofa,
              Fashion: Shirt,
              Vehicles: Bike,
              Books: Book,
              Appliances: Microwave,
            }[name] || Boxes;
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

