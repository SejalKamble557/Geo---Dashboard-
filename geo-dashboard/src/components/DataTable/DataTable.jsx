import { FixedSizeList as List } from 'react-window';
import DataTableRow from './DataTableRow';

const DataTable = ({ data, selectedId, onSelect }) => {
    // This helper function renders a single row based on the current scroll position
    const Row = ({ index, style }) => {
        const item = data[index];
        return (
            <div style={style}>
                <DataTableRow
                    item={item}
                    isSelected={selectedId === item.id}
                    onSelect={onSelect}
                />
            </div>
        );
    };

    return (
        <div className="virtual-table-container">
            {/* Table Header - Kept outside the list so it stays fixed at the top */}
            <div className="virtual-header">
                <div className="col">Project</div>
                <div className="col">Lat</div>
                <div className="col">Lng</div>
                <div className="col">Status</div>
                <div className="col">Updated</div>
            </div>

            {/* The Virtual List */}
            <List
                height={window.innerHeight - 250} // Adjust based on your header height
                itemCount={data.length}
                itemSize={50} // Height of each row in pixels
                width="100%"
            >
                {Row}
            </List>
        </div>
    );
};

export default DataTable;