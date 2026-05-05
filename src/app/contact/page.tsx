"use client"

import React, { useState, useEffect } from 'react';
// import { useForm, Controller } from 'react-hook-form';
// import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Layout from "../navigation"

type Errors = {
  [key: string]: string | undefined;
  firstName?: string;
  lastName?: string;
  email?: string;
  contact?: string;
  country?: string;
  date?: string;
};

export default function DealForm() {
  const [formValues, setFormValues] = useState({
    firstName: "",
    lastName: "",
    email: "",
    contact: "",
    country: "",
    date: "",
  });

  // useEffect(() => {
  //   toast.error("This is an error");
  // }, []);

  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const validateField = (name: string, value: string) => {
    let error = "";

    switch (name) {
      case "firstName":
      case "lastName":
        if (!value.trim()) {
          error = `${
            name === "firstName" ? "First Name" : "Last Name"
          } is required.`;
        } else if (value.length < 3) {
          error = `${
            name === "firstName" ? "First Name" : "Last Name"
          } must be at least 3 characters long.`;
        }
        break;

      case "email":
        if (!value.trim()) {
          error = "Email is required.";
        } else if (!/\S+@\S+\.\S+/.test(value)) {
          error = "Email is invalid.";
        }
        break;

      case "contact":
        if (!value.trim()) {
          error = "Contact Number is required.";
        } else if (!/^\d{10}$/.test(value)) {
          error = "Contact Number must be exactly 10 digits.";
        }
        break;

      case "country":
        if (!value.trim()) {
          error = "Country is required.";
        }
        break;

      case "date":
        if (!value.trim()) {
          error = "Date is required.";
        }
        break;

      default:
        break;
    }

    return error;
  };

  const validateAllFields = () => {
    const newErrors: Errors = {};

    Object.keys(formValues).forEach((field) => {
      const error = validateField(
        field,
        formValues[field as keyof typeof formValues]
      );
      if (error) newErrors[field] = error;
    });

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormValues((prevValues) => ({
      ...prevValues,
      [name]: value,
    }));

    console.log(`Field changed: ${name}, New value: ${value}`);

    // Clear error when the user types
    if (touched[name]) {
      const error = validateField(name, value);
      setErrors((prevErrors) => ({
        ...prevErrors,
        [name]: error,
      }));
    }
  };

  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setTouched((prevTouched) => ({
      ...prevTouched,
      [name]: true,
    }));

    const error = validateField(name, value);
    setErrors((prevErrors) => ({
      ...prevErrors,
      [name]: error,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (validateAllFields()) {
      toast.success("Form submitted successfully");
      //console.log("Form submitted successfully:", formValues);

      // Clear all input fields and errors
      setFormValues({
        firstName: "",
        lastName: "",
        email: "",
        contact: "",
        country: "",
        date: "",
      });
      setErrors({});
      setTouched({});
    } else {
      toast.error("All field are required.");
      //console.log("Form has errors. Please correct them.");
    }
  };

  return (
    <Layout>
      <form
        className="w-full max-w-lg mx-auto bg-white shadow-lg rounded-xl p-8"
        onSubmit={handleSubmit}
      >
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          Contact Us
        </h2>
        <div className="flex flex-col gap-y-5">
          {/* First Name */}
          <div>
            <label
              className="block text-sm font-semibold text-gray-700 mb-2"
              htmlFor="firstName"
            >
              First Name
            </label>
            <input
              className="w-full p-3 rounded-lg text-gray-900 border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none shadow-sm"
              placeholder="Enter your first name"
              type="text"
              name="firstName"
              id="firstName"
              value={formValues.firstName}
              onChange={handleInputChange}
              onBlur={handleBlur}
            />
            {errors.firstName && (
              <p className="text-red-600">{errors.firstName}</p>
            )}
          </div>

          {/* Last Name */}
          <div>
            <label
              className="block text-sm font-semibold text-gray-700 mb-2"
              htmlFor="lastName"
            >
              Last Name
            </label>
            <input
              className="w-full p-3 rounded-lg text-gray-900 border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none shadow-sm"
              placeholder="Enter your last name"
              type="text"
              name="lastName"
              id="lastName"
              value={formValues.lastName}
              onChange={handleInputChange}
              onBlur={handleBlur}
            />
            {errors.lastName && (
              <p className="text-red-600">{errors.lastName}</p>
            )}
          </div>

          {/* Date Picker */}
          <div>
            <label
              className="block text-sm font-semibold text-gray-700 mb-2"
              htmlFor="date"
            >
              Date
            </label>
            <input
              className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500"
              type="date"
              name="date"
              id="date"
              value={formValues.date}
              onChange={handleInputChange}
              onBlur={handleBlur}
            />
            {errors.date && <p className="text-red-600">{errors.date}</p>}
          </div>

          {/* Email */}
          <div>
            <label
              className="block text-sm font-semibold text-gray-700 mb-2"
              htmlFor="email"
            >
              Email Address
            </label>
            <input
              className="w-full p-3 rounded-lg text-gray-900 border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none shadow-sm"
              type="email"
              name="email"
              id="email"
              placeholder="Enter your email"
              value={formValues.email}
              onChange={handleInputChange}
              onBlur={handleBlur}
            />
            {errors.email && <p className="text-red-600">{errors.email}</p>}
          </div>

          {/* Contact Number */}
          <div>
            <label
              className="block text-sm font-semibold text-gray-700 mb-2"
              htmlFor="contact"
            >
              Contact Number
            </label>
            <input
              className="w-full p-3 rounded-lg text-gray-900 border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none shadow-sm"
              type="text"
              name="contact"
              id="contact"
              placeholder="Enter your contact number"
              value={formValues.contact}
              onChange={handleInputChange}
              onBlur={handleBlur}
            />
            {errors.contact && <p className="text-red-600">{errors.contact}</p>}
          </div>

          {/* Country Dropdown */}
          <div>
            <label
              className="block text-sm font-semibold text-gray-700 mb-2"
              htmlFor="country"
            >
              Country
            </label>
            <select
              name="country"
              id="country"
              className="w-full p-3 rounded-lg text-gray-900 border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none shadow-sm"
              value={formValues.country}
              onChange={handleInputChange}
              onBlur={handleBlur}
            >
              <option value="">Select your country</option>
              <option>United States of America</option>
              <option>United Arab Emirates</option>
              <option>Dubai</option>
              <option>India</option>
              <option>China</option>
              <option>Russia</option>
            </select>
            {errors.country && <p className="text-red-600">{errors.country}</p>}
          </div>

          {/* Submit Button */}
          <div>
            <button
              type="submit"
              className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:outline-none transition duration-300"
            >
              Submit
            </button>
          </div>
        </div>
      </form>
    </Layout>
  );
}