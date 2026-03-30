function Select({
    options,
    value,
    onChange,
    style = {},
    className = "",
}) {
    const defaultStyle = {
        display: "block",
        marginBottom: 10,
        padding: 8,
    };

    const handleChange = (e) => {
        onChange(e.target.value); // ✅ only value passed
    };

    return (
        <select
            value={value}
            onChange={handleChange}
            style={{ ...defaultStyle, ...style }}
            className={className}
        >
            <option value="">Select</option>
            {options.map((opt) => (
                <option key={opt.value} value={opt.value}>
                    {opt.label}
                </option>
            ))}
        </select>
    );
}

export default Select;