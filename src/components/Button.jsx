function Button({
    children,
    onClick,
    type = "button",
    style = {},
    className = "",
}) {
    const defaultStyle = {
        marginTop: 10,
        padding: 8,
        cursor: "pointer",
    };

    return (
        <button
            type={type}
            onClick={onClick}
            style={{ ...defaultStyle, ...style }}
            className={className}
        >
            {children}
        </button>
    );
}

export default Button;