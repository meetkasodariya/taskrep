import axios, { Axios } from "axios"
import { Formik } from "formik"
import React, { useEffect, useState } from "react"
import * as Yup from "yup"


 function Project() {
      const [EditProject,setEditProject]=useState("")
        const FetchProject= async()=>{
            const res= await axios.get("http://localhost:5000/api/projects")
        }
        useEffect(()=>{
            FetchProject();
        })
      const Formik={
        initialValues:{
            name:"",
            price:"",
            Due_date:"",
            description:""
        },
        validationSchema:Yup.object({
            name:Yup.string().required("Name is required"),
            price:Yup.number().required("Price is required"),
            Due_date:Yup.date().required("Due date is required"),
            description:Yup.string().required("Description is required")
        }),
        onSubmit:async(values,{resetForm})=>{
            try{
                const response=await axois.post("http://localhost:5000/api/projects",values)
                console.log(response.data)
                resetForm()
            }catch(error){
                console.log(error)
            }
        }
     }
    return (
        <div>
            <h1 className="text-2xl font-bold mb-4">Create Project</h1>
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
                            <label className="block text-sm font-medium text-gray-700">Price</label>
                            <input
                                type="number"
                                name="price"
                                onChange={handleChange}
                                onBlur={handleBlur}
                                value={values.price}
                                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                            />
                            {errors.price && touched.price && (
                                <div className="text-red-500 text-sm">{errors.price}</div>
                            )}
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Due Date</label>
                            <input
                                type="date"
                                name="Due_date"
                                onChange={handleChange}
                                onBlur={handleBlur}
                                value={values.Due_date}
                                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                            />
                            {errors.Due_date && touched.Due_date && (
                                <div className="text-red-500 text-sm">{errors.Due_date}</div>
                            )}
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Description</label>
                            <textarea
                                name="description"
                                onChange={handleChange}
                                onBlur={handleBlur}
                                value={values.description}
                                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                            />
                            {errors.description && touched.description && (
                                <div className="text-red-500 text-sm">{errors.description}</div>
                            )}
                             
                
        </div>
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="bg-blue-500 text-white px-4 py-2 rounded-md"
                        >
                            {isSubmitting ? "Submitting..." : "Submit"}
                        </button>
                    </form>
                )}
            </Formik>
            <div>
                   <table className=""> 
               <thead>
                <tr>
                    <th className="border px-4 py-2">Name</th>
                    <th className="border px-4 py-2">Price</th>
                    <th className="border px-4 py-2">Due Date</th>
                    <th className="border px-4 py-2">Description</th>
                    <th className="border px-4 py-2">Action</th>
                </tr>
                </thead>
                <tbody>
                    {FetchProject(
                        <tr>
                            <th>{FetchProject.name}</th>
                            <th>{FetchProject.price}</th>
                            <th>{FetchProject.Due_date}</th>
                            <th>{FetchProject.description}</th>
                        </tr>
                    )}
                    
                     </tbody>
                   </table>
        </div>
      </div>
    

    )}
    export default Project;
