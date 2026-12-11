import * as studentService from  '../services/studentService.js';

// SR code format: 2 digits, a hyphen, then 5 digits (e.g. 24-14728)
const SRCODE_REGEX = /^\d{2}-\d{5}$/;

export const fetchAllStudents = async (req, res) =>{
    const student =await studentService.fetchAllStudents();
    res.status(200).json(student);
};

//create
export const createStudent = async (req, res) => {
    const {name, srcode, program} = req.body;

    if (!name || !srcode || !program) {
        return res.status(400).json({
            success: false,
            error: "name, srcode and program are required"
        });
    }

    if (!SRCODE_REGEX.test(String(srcode).trim())) {
        return res.status(400).json({
            success: false,
            error: "Invalid SR code. Use the format 24-14728"
        });
    }

    const student = {name, srcode: String(srcode).trim(), program};

    try{
        const studentId = await studentService.createStudent(student);
        res.status(200).json({
            success: true,
            message: studentId
        });
    }catch(e){
        console.log(e);
        res.status(e.status || 500).json({
            error: e.status ? e.message : "Internal Server Error"
        });
    }
}

//editstudent
export const editStudent = async (req, res) => {
    const {name, srcode, program} = req.body;
    const { id } = req.params;

    if (!name || !srcode || !program) {
        return res.status(400).json({
            success: false,
            error: "name, srcode and program are required"
        });
    }

    if (!SRCODE_REGEX.test(String(srcode).trim())) {
        return res.status(400).json({
            success: false,
            error: "Invalid SR code. Use the format 24-14728"
        });
    }

    const student = {id: parseInt(id), name, srcode: String(srcode).trim(), program};

    try{
        const updatedStudent = await studentService.updateStudent(student);
        res.status(200).json({
            success: true,
            message: updatedStudent
        });
    }catch(e){
        console.log(e);
        res.status(e.status || 500).json({
            error: e.status ? e.message : "Internal Server Error"
        });
    }
}


//delete
export const deleteStudent = async (req, res) => {
    const { id } = req.params;
   
    try{
        const deletedStudent = await studentService.deleteStudent(parseInt(id));
        res.status(200).json({
            success: true,
            message: deletedStudent
        });
    }catch(e){
        console.log(e);
        res.status(e.status || 404).json({
            error: e.status ? e.message : "Student does not exist!"
        });
    }
}