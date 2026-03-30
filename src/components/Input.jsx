function Input({
    placeholder,
    value,
    onChange,
    type = "text",
    style = {},
    className = "",
}) {
    const defaultStyle = {
        display: "block",
        marginBottom: 10,
        padding: 8,
    };

    return (
        <input
            type={type}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            style={{ ...defaultStyle, ...style }} // 🔥 merge
            className={className}
        />
    );
}

export default Input;