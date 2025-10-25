import s from "./App.module.css";

function CardHeader({ children }: { children: React.ReactNode }) {
  return <header className={s.header}>{children}</header>;
}

export default CardHeader;
