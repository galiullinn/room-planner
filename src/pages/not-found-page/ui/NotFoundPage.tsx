import styles from "./NotFoundPage.module.css";

interface NotFoundPageProps {
  className?: string;
}

const NotFoundPage = (props: NotFoundPageProps) => {
  const { className } = props;

  return (
    <div className={`${styles.notFound} ${className ?? ""}`}>
      <h1>Page not found</h1>
    </div>
  );
};

export default NotFoundPage;
