const DataTableRow = ({ item, isSelected, onSelect }) => {
    return (
        <div
            className={`virtual-row ${isSelected ? "selected-row" : ""}`}
            onClick={() => onSelect(item.id)}
        >
            <div className="col">{item.project}</div>
            <div className="col">{item.lat}</div>
            <div className="col">{item.lng}</div>
            <div className="col">
                <span className={`status-badge ${item.status?.toLowerCase().replace(" ", "-")}`}>
                    {item.status}
                </span>
            </div>
            <div className="col date">{item.updated || "N/A"}</div>
        </div>
    );
};

export default DataTableRow;