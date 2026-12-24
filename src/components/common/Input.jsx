/**
 * 라벨과 오류 메시지를 포함한 입력창 (multiline이면 textarea)
 * @param {{ label: string, name: string, value: string, onChange: Function,
 *           error?: string, multiline?: boolean, rows?: number }} props
 */
function Input({ label, name, value, onChange, error, multiline = false, rows = 10, ...rest }) {
  const Field = multiline ? 'textarea' : 'input';

  return (
    <div className="form-row">
      {label && <label htmlFor={name}>{label}</label>}
      <Field
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        rows={multiline ? rows : undefined}
        className={error ? 'has-error' : ''}
        {...rest}
      />
      {error && <p className="error">{error}</p>}
    </div>
  );
}

export default Input;