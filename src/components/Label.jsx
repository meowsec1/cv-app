export default function Label({ labelValue, value, onChange, name }) {
  return (
    <div>
      <label htmlFor={name}>{labelValue}</label>
      <input id={name} name={name} value={value} onChange={onChange} />
    </div>
  )
}
