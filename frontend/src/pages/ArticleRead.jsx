import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api";

export default function ArticleRead() {
  const { id } = useParams();
  const [article, setArticle] = useState(null);

  useEffect(() => {
    const start = Date.now();

    API.get(`/articles/${id}`)
      .then(res => setArticle(res.data));

    return () => {
      const duration = (Date.now() - start) / 1000;
      API.post("/tracking", { articleId: id, duration });
    };
  }, [id]);

  const handleHighlight = async () => {
    const text = window.getSelection().toString();
    const note = prompt("Add note");

    await API.post("/student/highlights", {
      articleId: id,
      text,
      note
    });

    alert("Saved highlight");
  };

  if (!article) return <div>Loading...</div>;

return (
  <div
    onMouseUp={handleHighlight}
    className="bg-white p-6 rounded shadow space-y-6"
  >
    <h2 className="text-2xl font-bold">
      {article.title}
    </h2>

    {article.contentBlocks.map((block, i) => {
      if (block.type === "text")
        return <p key={i} className="leading-relaxed">{block.value}</p>;

      if (block.type === "image")
        return <img key={i} src={block.value} className="rounded" />;

      if (block.type === "video")
        return (
          <iframe
            key={i}
            src={block.value}
            className="w-full h-64 rounded"
          />
        );

      return null;
    })}
  </div>
);
}