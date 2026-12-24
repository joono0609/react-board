/**
 * 데이터가 없을 때 표시
 * @param {{ icon?: string, message: string, action?: React.ReactNode }} props
 */
function EmptyState({ icon = '📭', message, action }) {
  return (
    <div className="state-box">
      <div className="state-icon">{icon}</div>
      <p>{message}</p>
      {action && <div className="state-action">{action}</div>}
    </div>
  );
}

export default EmptyState;