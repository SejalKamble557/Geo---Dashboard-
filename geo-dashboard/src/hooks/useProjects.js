import { useEffect, useState } from "react"
import { fetchProjects } from "../services/api"

export const useProjects = () => {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Fetching from the local data folder
        import('../data/projects.json')
            .then((module) => {
                setProjects(module.default);
                setLoading(false);
            })
            .catch((err) => {
                console.error("Failed to load projects:", err);
                setLoading(false);
            });
    }, []);

    return { projects, loading };
};


