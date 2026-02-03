const StatusFilter = ({ selectedStatus, onStatusChange }) => {
    const statuses = ["All", "In Progress", "Completed", "Pending"];

    return (
        <div className="filter-container" style={{ padding: '10px' }}>
            <label htmlFor="status-filter" style={{ marginRight: '10px', fontSize: '14px' }}>
                Filter by Status:
            </label>
            <select
                id="status-filter"
                value={selectedStatus}
                onChange={(e) => onStatusChange(e.target.value)}
                style={{
                    padding: '5px',
                    borderRadius: '4px',
                    background: '#2a2a2a',
                    color: 'white',
                    border: '1px solid #444'
                }}
            >
                {statuses.map((status) => (
                    <option key={status} value={status}>
                        {status}
                    </option>
                ))}
            </select>
        </div>
    );
};

export default StatusFilter;