export function getArticle(counterClick) {
  return fetch("http://dummyjson.com/posts/" + counterClick).then((data) => data.json());
}
