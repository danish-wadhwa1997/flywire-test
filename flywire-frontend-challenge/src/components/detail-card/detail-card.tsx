import type React from 'react';

interface DetailCardProps {
  title: string;
  body?: string;
  footerAction?: string;
}

const styles = {
  card:
    'flex min-w-[180px] flex-col justify-between rounded-2xl bg-white px-5 py-4 shadow-sm border border-gray-200',
  title: 'text-xs font-semibold tracking-wide text-gray-500 uppercase',
  body: 'mt-2 text-2xl font-semibold text-gray-900',
  footer: 'mt-1 text-xs text-gray-500',
};

const DetailCard: React.FC<DetailCardProps> = ({ title, body, footerAction }) => {
  return (
    <section className={styles.card} aria-label={title}>
      <div>
        <p className={styles.title}>{title}</p>
        {body && <p className={styles.body}>{body}</p>}
      </div>
      {footerAction && <p className={styles.footer}>{footerAction}</p>}
    </section>
  );
};

export default DetailCard;