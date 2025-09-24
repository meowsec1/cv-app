export default function Label({labelValue, value, onChange}) {
    return (
    <div>
        <label>{labelValue}</label>
        <input value={value} onChange={onChange}/>
    </div>
)}