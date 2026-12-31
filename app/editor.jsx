import { conditions } from "./filters";
import { values } from "./api";
export function Form({ fields, record = {}, save, options = {} }) {
  return (
    <form className="panel" onSubmit={(e) => save(values(e))}>
      {fields.split(" ").map((k) => (
        <label className="grid gap-1" key={k}>
          {k}
          {options[k] ? (
            <select defaultValue={record[k]} name={k}>
              {options[k].map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          ) : (
            <input
              required
              defaultValue={record[k]}
              type={
                ["image", "document"].includes(k)
                  ? "url"
                  : ["price", "rating"].includes(k)
                    ? "number"
                    : "text"
              }
              min="1"
              max={k === "rating" ? 5 : undefined}
              name={k}
            />
          )}
        </label>
      ))}
      <button className="button">Save</button>
    </form>
  );
}
export function Editor({ item, cats, send }) {
  return (
    <Form
      fields="title description price category condition location image"
      record={item}
      save={(body) => send("inventory", { ...body, id: item?._id })}
      options={{ category: cats.map((x) => x.name), condition: conditions }}
    />
  );
}
