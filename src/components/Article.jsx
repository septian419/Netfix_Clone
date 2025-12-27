function Articles(props) {
  const title = props.title;
  const description = props.description;
  return (
    <div>
      <article>
        <h3>{title}</h3>
        <p>{description}</p>
      </article>
    </div>
  );
}

export default Articles;
