import { useState } from "react";
import API from "../api";

export default function CreateArticle() {
    const categories = ["English", "Maths", "Tamil", "Science", "Social"];
  const [article, setArticle] = useState({
    title: "",
    category: "",
    contentBlocks: []
  });

  const addTextBlock = () => {
    setArticle({
      ...article,
      contentBlocks: [
        ...article.contentBlocks,
        { type: "text", value: "" }
      ]
    });
  };

  const handleSubmit = async () => {
    await API.post("/articles", article);
    alert("Created");
  };

return (
  <div className="bg-white p-6 rounded shadow space-y-6 max-w-2xl">

    <h2 className="text-2xl font-bold">
      Create Article
    </h2>

    <input
      className="w-full border p-2 rounded"
      placeholder="Title"
      onChange={(e) =>
        setArticle({ ...article, title: e.target.value })
      }
    />

<select
  className="w-full border p-2 rounded"
  value={article.category}
  onChange={(e) =>
    setArticle({ ...article, category: e.target.value })
  }
>
  <option value="">Select Category</option>
  {categories.map((cat) => (
    <option key={cat} value={cat}>
      {cat}
    </option>
  ))}
</select>

    <button
      onClick={addTextBlock}
      className="bg-blue-600 text-white px-4 py-2 rounded"
    >
      Add Text Block
    </button>

    {article.contentBlocks.map((block, index) => (
      <textarea
        key={index}
        className="w-full border p-2 rounded"
        placeholder="Enter text..."
        onChange={(e) => {
          const updated = [...article.contentBlocks];
          updated[index].value = e.target.value;
          setArticle({ ...article, contentBlocks: updated });
        }}
      />
    ))}

    <button
      onClick={handleSubmit}
      className="bg-green-600 text-white px-4 py-2 rounded"
    >
      Create Article
    </button>

  </div>
);
}