import React, { use } from "react";
import { Formik } from "formik";
import * as Yup from "yup";
import axios from "axios";
 function Task(){
    const FetchTask= async()=>{
        const res= await axios.get("http://localhost:5000/api/projects")
    }
    useEffect(()=>{
       FetchTask();
    })
  const Formik={
    initialValues:{
        name:"",
        project_id:"",
        due_date:"",
        description:""
    },
    validationSchema:Yup.object({
        name:Yup.string().required("Name is required"),
        project_id:Yup.string().required("Project ID is required"),
        due_date:Yup.date().required("Due date is required"),
        description:Yup.string().required("Description is required")
    }),
    onSubmit:async(values,{resetForm})=>{
        try{
            const response=await axios.post("http://localhost:5000/api/tasks",values)
            console.log(response.data)
            resetForm()
        }catch(error){
            console.log(error)
        }
    }
}
    return(
        <div>
            <h1 className="text-2xl font-bold mb-4">Create Task</h1>
            <Formik
                initialValues={Formik.initialValues}
                validationSchema={Formik.validationSchema}
                onSubmit={Formik.onSubmit}
            >
                {({
                    values,
                    errors,
                    touched,
                    handleChange,
                    handleBlur,
                    handleSubmit,
                    isSubmitting
                }) => (
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Name</label>
                            <input
                                type="text"
                                name="name"
                                onChange={handleChange}
                                onBlur={handleBlur}
                                value={values.name}
                                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                            />
                            {errors.name && touched.name && (
                                <div className="text-red-500 text-sm">{errors.name}</div>
                            )}
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Project ID</label>
                            <input
                                type="text"
                                name="project_id"
                                onChange={handleChange}
                                onBlur={handleBlur}
                                value={values.project_id}
                                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                            />
                            {errors.project_id && touched.project_id && (
                                <div className="text-red-500 text-sm">{errors.project_id}</div>
                            )}
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Due Date</label>
                            <input
                                type="date"
                                name="due_date"
                                onChange={handleChange}
                                onBlur={handleBlur}
                                value={values.due_date}
                                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                            />
                            {errors.due_date && touched.due_date && (
                                <div className="text-red-500 text-sm">{errors.due_date}</div>
                            )}
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Description</label>
                            <textarea
                                name
                                type="text"
                                onChange={handleChange}
                                onBlur={handleBlur}
                                value={values.description}
                                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                            />
                            {errors.description && touched.description && (
                                <div className="text-red-500 text-sm">{errors.description}</div>
                            )}
                        </div>
                        <div>
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="bg-blue-500 text-white px-4 py-2 rounded-md"
                            >
                                {isSubmitting ? "Submitting..." : "Submit"}
                            </button>       
                        </div>
                    </form>
                 
                 
                )}
            </Formik>
            <table>
            <thead>
                <tr>
                    <th className="border px-4 py-2">Name</th>
                    <th className="border px-4 py-2">Due Date</th>
                    <th className="border px-4 py-2">Description</th>
                    <th className="border px-4 py-2">Action</th>
                </tr>
                </thead>
               <tbody>
                <tr>
                    <th>{FetchTask.name}</th>
                    <th>{FetchTask.due_date}</th>
                    <th>{FetchTask.description}</th>
                </tr>
               </tbody>
            </table>
        </div>

    )
}
export default Task;