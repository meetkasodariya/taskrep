import React, { useEffect, useState } from "react";
import { Formik } from "formik";
import * as Yup from "yup";
import axios from "axios";

function Task() {
  const [tasks, setTasks] = useState([]);
  const [editTask, setEditTask] = useState(null);

 
  const fetchTasks = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/tasks");
      setTasks(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/tasks/${id}`);
      fetchTasks();
    } catch (err) {
      console.error(err);
    }
  };

  const formikConfig = {
    initialValues: {
      name: editTask ? editTask.name : "",
      project_id: editTask ? editTask.project_id : "",
      due_date: editTask ? editTask.due_date : "",
      description: editTask ? editTask.description : "",
    },
    enableReinitialize: true,
    validationSchema: Yup.object({
      name: Yup.string().required("Name is required"),
      project_id: Yup.string().required("Project ID is required"),
      due_date: Yup.date().required("Due date is required"),
      description: Yup.string().required("Description is required"),
    }),
    onSubmit: async (values, { resetForm }) => {
      try {
        if (editTask) {
         
          await axios.put(
            `http://localhost:5000/api/tasks/${editTask._id}`,
            values
          );
          setEditTask(null);
        } else {
         
          await axios.post("http://localhost:5000/api/tasks", values);
        }
        fetchTasks();
        resetForm();
      } catch (error) {
        console.error(error);
      }
    },
  };

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">
        {editTask ? "Edit Task" : "Create Task"}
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
              <label className="block text-sm font-medium">Project ID</label>
              <input
                type="text"
                name="project_id"
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.project_id}
                className="mt-1 block w-full border rounded-md p-2"
              />
              {errors.project_id && touched.project_id && (
                <div className="text-red-500 text-sm">{errors.project_id}</div>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium">Due Date</label>
              <input
                type="date"
                name="due_date"
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.due_date}
                className="mt-1 block w-full border rounded-md p-2"
              />
              {errors.due_date && touched.due_date && (
                <div className="text-red-500 text-sm">{errors.due_date}</div>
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
              {editTask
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
              <th className="border px-4 py-2">Project ID</th>
              <th className="border px-4 py-2">Due Date</th>
              <th className="border px-4 py-2">Description</th>
              <th className="border px-4 py-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((t) => (
              <tr key={t._id}>
                <td className="border px-4 py-2">{t.name}</td>
                <td className="border px-4 py-2">{t.project_id}</td>
                <td className="border px-4 py-2">{t.due_date}</td>
                <td className="border px-4 py-2">{t.description}</td>
                <td className="border px-4 py-2">
                  <button
                    className="bg-yellow-500 text-white px-2 py-1 rounded mr-2"
                    onClick={() => setEditTask(t)}
                  >
                    Edit
                  </button>
                  <button
                    className="bg-red-500 text-white px-2 py-1 rounded"
                    onClick={() => handleDelete(t._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {tasks.length === 0 && (
              <tr>
                <td colSpan="5" className="text-center p-4">
                  No tasks found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Task;
