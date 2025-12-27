import { useState, useEffect } from "react";
import "./App.css";
import { getArticle } from "./utils/getArticle";
import Articles from "./components/Article";
import LimitArticle from "./components/LimitArticle";
import WebTitle from "./components/WebTitle";
import Layout from "./components/Layout";

function App() {
  const [article, setArticle] = useState("");
  const [counterClick, setCounterClick] = useState(1);

  useEffect(() => {
    getArticle(counterClick).then((result) => setArticle(result));
  }, [counterClick]);

  function nextArticle() {
    setCounterClick(counterClick + 1);
  }

  function preArticle() {
    setCounterClick(counterClick - 1);
  }

  return (
    <Layout>
      <WebTitle title="Netflix Clone" description="Ini adalah deskripsi Website" />
      <Articles title={article.title} description={article.body} />
      {counterClick > 4 ? (
        <LimitArticle />
      ) : (
        <div>
          <button onClick={preArticle}>Previous Article</button>
          {counterClick}
          <button onClick={nextArticle}>Next Article</button>
        </div>
      )}
    </Layout>
  );
}
export default App;
