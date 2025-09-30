import React, { useEffect, useState } from "react";
import axios from "axios";
import { Formik } from "formik";
import * as Yup from "yup";

function Project() {
  const [projects, setProjects] = useState([]);
  const [editProject, setEditProject] = useState(null);

  const fetchProjects = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/projects");
      setProjects(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/projects/${id}`);
      fetchProjects();
    } catch (err) {
      console.error(err);
    }
  };

  const formikConfig = {
    initialValues: {
      name: editProject ? editProject.name : "",
      price: editProject ? editProject.price : "",
      Due_date: editProject ? editProject.Due_date : "",
      description: editProject ? editProject.description : "",
    },
    enableReinitialize: true,
    validationSchema: Yup.object({
      name: Yup.string().required("Name is required"),
      price: Yup.number().required("Price is required"),
      Due_date: Yup.date().required("Due date is required"),
      description: Yup.string().required("Description is required"),
    }),
    onSubmit: async (values, { resetForm }) => {
      try {
        if (editProject) {
          
          await axios.put(
            `http://localhost:5000/api/projects/${editProject._id}`,
            values
          );
          setEditProject(null);
        } else {
              await axios.post("http://localhost:5000/api/projects", values);
        }
        fetchProjects();
        resetForm();
      } catch (error) {
        console.error(error);
      }
    },
  };

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">
        {editProject ? "Edit Project" : "Create Project"}
      </h1>

      <Formik {...formikConfig}>
        {({
          values,
          errors,
          touched,
          handleChange,
          handleBlur,
          handleSubmit,
          isSubmitting,
        }) => (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium">Name</label>
              <input
                type="text"
                name="name"
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.name}
                className="mt-1 block w-full border rounded-md p-2"
              />
              {errors.name && touched.name && (
                <div className="text-red-500 text-sm">{errors.name}</div>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium">Price</label>
              <input
                type="number"
                name="price"
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.price}
                className="mt-1 block w-full border rounded-md p-2"
              />
              {errors.price && touched.price && (
                <div className="text-red-500 text-sm">{errors.price}</div>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium">Due Date</label>
              <input
                type="date"
                name="Due_date"
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.Due_date}
                className="mt-1 block w-full border rounded-md p-2"
              />
              {errors.Due_date && touched.Due_date && (
                <div className="text-red-500 text-sm">{errors.Due_date}</div>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium">Description</label>
              <textarea
                name="description"
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.description}
                className="mt-1 block w-full border rounded-md p-2"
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
              {editProject
                ? isSubmitting
                  ? "Updating..."
                  : "Update"
                : isSubmitting
                ? "Submitting..."
                : "Submit"}
            </button>
          </form>
        )}
      </Formik>
      <div className="mt-6">
        <table className="border-collapse border w-full">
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
            {projects.map((p) => (
              <tr key={p._id}>
                <td className="border px-4 py-2">{p.name}</td>
                <td className="border px-4 py-2">{p.price}</td>
                <td className="border px-4 py-2">{p.Due_date}</td>
                <td className="border px-4 py-2">{p.description}</td>
                <td className="border px-4 py-2">
                  <button
                    className="bg-yellow-500 text-white px-2 py-1 rounded mr-2"
                    onClick={() => setEditProject(p)}
                  >
                    Edit
                  </button>
                  <button
                    className="bg-red-500 text-white px-2 py-1 rounded"
                    onClick={() => handleDelete(p._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {projects.length === 0 && (
              <tr>
                <td colSpan="5" className="text-center p-4">
                  No projects found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Project;
