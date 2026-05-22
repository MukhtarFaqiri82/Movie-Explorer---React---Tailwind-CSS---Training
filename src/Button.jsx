
function Button({ name }) {
    return (
        <button value={name} className="bg-[#ffffff7a] backdrop-blur-3xl outline-none  w-30 h-8 rounded font-bold hover:shadow-2xl shadow-white">{name}</button>
    )
}

export default Button