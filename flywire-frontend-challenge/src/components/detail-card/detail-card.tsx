import type React from "react";

interface DetailCardProps {
  title: string;
  body?: React.ReactNode;
  footerAction?: string;
}

const styles = {
  card: "flex-1 flex min-w-[180px] flex-col justify-between items-center rounded-2xl bg-white px-5 py-4 shadow-sm",
  title: "text-xs font-semibold tracking-wide text-gray-500 capitalize",
  body: "mt-2 text-2xl font-semibold text-gray-900",
  footer: "mt-1 text-xs text-gray-500",
};

const DetailCard: React.FC<DetailCardProps> = ({
  title,
  body,
  footerAction,
}) => {
  return (
    <section className={styles.card} aria-label={title}>
      <div>
        <p className={styles.title}>{title}</p>
        {body && <div className={styles.body}>{body}</div>}
        {footerAction && <p className={styles.footer}>{footerAction}</p>}
      </div>
    </section>
  );
};

export default DetailCard;
