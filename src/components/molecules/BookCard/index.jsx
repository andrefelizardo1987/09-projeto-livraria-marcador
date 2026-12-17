import { Link } from "react-router";
import formatDate from "../../../utils/date";
import styles from "./book-card.module.css";

export default function BookCard({ book }) {
  return (
    <article className={styles.card}>
      <img src={book.image} alt={`Capa do livro $ {book.title}`} />

      <div className={styles.info}>
        <h2>{book.title}</h2>
        <p className={styles.author}>{book.author} </p>
        <p className={styles.details}>
          {" "}
          {book.category} • {formatDate(book.releaseDate)}
        </p>
        <p className={styles.price}>{FomartCurrency(book.price)}</p>
        <Link className={styles.link} to={`/livros/${book.id}`}>
          {" "}
          Ver detalhes{" "}
        </Link>
        <button className={styles.button}>Adicionar à sacola</button>
      </div>
    </article>
  );
}
