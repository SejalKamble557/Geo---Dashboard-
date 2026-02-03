import { useState, useMemo } from "react";
import { useProjects } from "../hooks/useProjects";
import DataTable from "../components/DataTable/DataTable";
import MapView from "../components/MapView/MapView";
import StatusFilter from "../components/Filters/StatusFilter";
import "../App.css";

const Dashboard = () => {
    const { projects, loading } = useProjects();
    const [selectedId, setSelectedId] = useState(null);
    const [statusFilter, setStatusFilter] = useState("All");
    const [searchTerm, setSearchTerm] = useState("");

    // Performance: Filter logic runs only when dependencies change
    const filteredProjects = useMemo(() => {
        if (!projects || !Array.isArray(projects)) return [];
        return projects.filter((p) => {
            const matchesStatus = statusFilter === "All" || p.status === statusFilter;
            const matchesSearch = p.project.toLowerCase().includes(searchTerm.toLowerCase());
            return matchesStatus && matchesSearch;
        });
    }, [projects, statusFilter, searchTerm]);

    // Calculate statistics dynamically based on filtered results
    const stats = useMemo(() => {
        return {
            total: filteredProjects.length,
            completed: filteredProjects.filter(p => p.status === "Completed").length,
            inProgress: filteredProjects.filter(p => p.status === "In Progress").length
        };
    }, [filteredProjects]);

    if (loading) return <div className="loading-screen">Loading 5,000+ Projects...</div>;

    return (
        <div className="dashboard">
            <div className="table-container">
                <header className="sidebar-header">
                    <h2>Geo-Projects</h2>

                    {/* Stats Bar UI */}
                    <div className="stats-bar">
                        <div className="stat-card">
                            <span className="label">Filtered</span>
                            <span className="value">{stats.total}</span>
                        </div>
                        <div className="stat-card">
                            <span className="label">Completed</span>
                            <span className="value">{stats.completed}</span>
                        </div>
                        <div className="stat-card">
                            <span className="label">In Progress</span>
                            <span className="value">{stats.inProgress}</span>
                        </div>
                    </div>

                    <div className="search-box">
                        <input
                            className="search-input"
                            placeholder="Search projects..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <StatusFilter
                        selectedStatus={statusFilter}
                        onStatusChange={setStatusFilter}
                    />
                </header>

                <div className="table-wrapper">
                    <DataTable
                        data={filteredProjects}
                        selectedId={selectedId}
                        onSelect={setSelectedId}
                    />
                </div>
            </div>

            <div className="map-container">
                <MapView
                    data={filteredProjects}
                    selectedId={selectedId}
                    onSelect={setSelectedId}
                />
            </div>
        </div>
    );
};

export default Dashboard;