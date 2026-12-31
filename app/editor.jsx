import { conditions } from "./filters";
import { values } from "./api";
export function Form({ fields, record = {}, save, options = {} }) {
  return (
    <form
      className="panel"
      onSubmit={async (e) => {
        let body = values(e);
        if (body.document) {
          if (body.document.size > 1400000)
            return alert("Upload a JPEG or PNG smaller than 1.4 MB");
          const reader = new FileReader();
          reader.onload = () => save({ ...body, document: reader.result });
          reader.readAsDataURL(body.document);
        } else save(body);
      }}
    >
      {fields.split(" ").map((k) => (
        <label className="grid gap-1" key={k}>
          {k === "extraImages"
            ? "Extra HTTPS image links (comma separated)"
            : k
                .replace(/([A-Z])/g, " $1")
                .replace(/^./, (c) => c.toUpperCase())}
          {k === "document" ? (
            <>
              <small>
                JPEG or PNG up to 1.4 MB. Use a sample document for evaluation.
              </small>
              <input
                type="file"
                name={k}
                required
                accept="image/png,image/jpeg"
              />
            </>
          ) : options[k] ? (
            <select required defaultValue={record[k]} name={k}>
              {options[k].map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          ) : (
            <input
              required={k !== "extraImages"}
              defaultValue={record[k]}
              type={
                k === "image" && !record.image?.startsWith("/")
                  ? "url"
                  : ["price", "rating"].includes(k)
                    ? "number"
                    : "text"
              }
              minLength={k === "extraImages" ? undefined : 2}
              maxLength={k === "title" ? 120 : k === "location" ? 100 : 2000}
              pattern={
                k === "phone"
                  ? "[+0-9 ]{7,20}"
                  : k === "image" && !record.image?.startsWith("/")
                    ? "https://.+"
                    : undefined
              }
              min="1"
              max={k === "rating" ? 5 : k === "price" ? 999999 : undefined}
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
      fields="title description price category condition location image extraImages"
      record={{ ...item, extraImages: item?.images?.slice(1).join(", ") }}
      save={(body) =>
        send("inventory", {
          ...body,
          extraImages: body.extraImages
            .split(",")
            .map((x) => x.trim())
            .filter(Boolean),
          id: item?._id,
        })
      }
      options={{ category: cats.map((x) => x.name), condition: conditions }}
    />
  );
}
