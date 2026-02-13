import { useEffect, useState } from "react";
import API from "../api";
import { Link } from "react-router-dom";

export default function ArticleList() {
  const [articles, setArticles] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    API.get(`/articles?keyword=${search}`)
      .then(res => setArticles(res.data));
  }, [search]);

return (
  <div className="bg-white p-6 rounded shadow space-y-4">

    <input
      className="border p-2 w-full rounded"
      placeholder="Search articles..."
      onChange={(e) => setSearch(e.target.value)}
    />

    {articles.map(a => (
      <div key={a._id} className="border p-4 rounded hover:shadow">

        <h4 className="font-semibold text-lg">
          {a.title}
        </h4>

        <p className="text-sm text-gray-500">
          {a.category}
        </p>

        <Link
          to={`/articles/${a._id}`}
          className="text-blue-600 hover:underline"
        >
          Read Article →
        </Link>

      </div>
    ))}

  </div>
);
}