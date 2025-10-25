import s from "./Card.module.css";

function Card({ children }: { children: React.ReactNode }) {
  return <div className={s.card}>{children}</div>;
}

export default Card;
