const BASE_URL = process.env.REACT_APP_BASE_URL || 'https://localhost:3000/api/v1';

export const building = {
    CREATE_BUILDING: `${BASE_URL}/building/createBuilding`,
    UPDATE_BUILDING: `${BASE_URL}/building/updateBuilding/`,
    GET_ALL_BUILDINGS: `${BASE_URL}/building/getAllBuildings`,
    GET_SINGLE_BUILDING: `${BASE_URL}/building/getSingleBuilding/`,
    DELETE_BUILDING: `${BASE_URL}/building/deleteBuilding/`,
}

export const Classroom = {
    CREATE_CLASSROOM: `${BASE_URL}/classroom/createClass`,
    UPDATE_CLASSROOM: `${BASE_URL}/classroom/updateClass/`,
    GET_ALL_CLASSROOMS: `${BASE_URL}/classroom/getAllClass`,
    CLASS_BY_BUILDING: `${BASE_URL}/classroom/getClassByBuilding/`,
    DELETE_CLASSROOM: `${BASE_URL}/classroom/deleteClass/`,
}