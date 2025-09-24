export default function Button({text, onSubmit}) {
    return (
        <button onClick={onSubmit}>{text}</button>
    )
}