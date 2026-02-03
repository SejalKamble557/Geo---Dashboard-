import data from "../data/projects.json"

export const fetchProjects = async (page = 1, limit = 100) => {
    const start = (page - 1) * limit
    const end = start + limit

    return {
        data: data.slice(start, end),
        total: data.length
    }
}
export const fetchProjectById = async (id) => {
    return data.find(project => project.id === id)
}