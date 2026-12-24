/**
 * 제목, 본문, 하단 영역을 가진 카드
 * @param {{ title?: React.ReactNode, footer?: React.ReactNode, children: React.ReactNode }} props
 */
function Card({ title, footer, children }) {
  return (
    <section className="card">
      {title && <div className="card-header">{title}</div>}
      <div className="card-body">{children}</div>
      {footer && <div className="card-footer">{footer}</div>}
    </section>
  );
}

export default Card;