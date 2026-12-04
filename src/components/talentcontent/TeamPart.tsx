"use client";
import Image from "next/image";
import React, { useEffect, useState, useRef } from "react";
import { Formik, Form, Field, ErrorMessage, FieldProps } from "formik";
import * as Yup from "yup";
import CustomSelect from "../common/CustomSelect";
import { motion } from "framer-motion";

type Content = {
  data: any;
};

interface FormValues {
  name: string;
  email: string;
  number: string;
  state: string;
  position: string;
  resume: File | null;
  terms: boolean;

}

export default function TeamPart({ data }: Content) {
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [resumeError, setResumeError] = useState<string | null>(null);
  const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  const handleSubmit = async (values: FormValues, actions: any) => {
    try {
      if (!values.resume) {
        setErrorMessage("Resume file is required.");
        return;
      }

      const formData = new FormData();
      const { resume, ...rest } = values;
      formData.append("_payload", JSON.stringify(rest));
      if (resume) {
        formData.append("file", resume);
      }

      const response = await fetch(`${process.env.API_ENDPOINT}/contacts`, {
        method: "POST",
        headers: {
          Authorization: `users API-Key ${process.env.ACCESS_KEY}`,
        },
        body: formData,
      });

      const result = await response.json();
      if (response.ok) {
        setSuccessMessage("Application submitted successfully!");
        setErrorMessage("");
        actions.resetForm();
      } else {
        setErrorMessage(
          result?.message || "Something went wrong. Please try again.",
        );
        setSuccessMessage("");
      }
    } catch (error) {
      console.error("Error:", error);
      setErrorMessage("Something went wrong. Please try again later.");
      setSuccessMessage("");
    }
  };

  useEffect(() => {
    if (successMessage) {
      const timeout = setTimeout(() => setSuccessMessage(""), 5000);
      return () => clearTimeout(timeout);
    }
  }, [successMessage]);

  // const FILE_SIZE = 10 * 1024 * 1024; // 2MB
  const SUPPORTED_FORMATS = [
    "application/pdf",
    "application/msword",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ];

  // Set FILE_SIZE correctly to 10 MB
  const FILE_SIZE = 10 * 1024 * 1024; // 10MB

  const validationSchema = Yup.object().shape({
    name: Yup.string()
      .required("Name is required.")
      .matches(/^[A-Za-z ]+$/, "Only alphabets are allowed.")
      .min(2, "Name must be at least 2 characters."),
    email: Yup.string()
      .email("Invalid email address.")
      .required("Email is required.")
      .matches(
        emailPattern,
        "Email must include a valid domain (e.g. .com, .org).",
      ),
    number: Yup.string()
      .required("Mobile number is required.")
      .matches(/^[6-9]\d{9}$/, "Please enter valid mobile no."),
    state: Yup.string().required("Please select a state."),
    position: Yup.string().required("Please select a job position."),
    resume: Yup.mixed<File>()
      .nullable()
      .required("Resume is required.")
      .test(
        "fileSize",
        "File size must be less than 10MB.",
        (value) => !value || (value instanceof File && value.size <= FILE_SIZE),
      )
      .test(
        "fileFormat",
        "Unsupported file format. Only PDF, DOC, DOCX allowed.",
        (value) =>
          !value ||
          (value instanceof File && SUPPORTED_FORMATS.includes(value.type)),
      ),
    terms: Yup.boolean().oneOf([true], "Please accept terms & conditions."),

  });

  // Handle Text Change & Blur

  const handleTextChange = (value: string) => {
    return value
      .replace(/[^A-Za-z\s,\/&-]/g, "") // allow only A-Z, space, , / & -
      .replace(/\s+/g, " ")             // collapse multiple spaces
      .replace(/^ /, "");              // no leading space
  };

  const handleTextBlur = (value: string) => {
    return value.trimEnd(); // remove trailing spaces only
  };


  return (
    <section
      className="w-full relative overflow-hidden max-md:h-auto max-md:py-10 max-md:pt-0 bg-white"
      id={data?.formAnchorId}
    >
      <div className="absolute inset-0 z-0 max-md:hidden">
        {data?.backgroundImage?.url && (
          <Image
            src={data?.backgroundImage?.url}
            alt={data?.backgroundImage?.alt}
            fill
            className="w-full h-full object-cover max-lg:object-left"
            priority
          />
        )}
      </div>
      <div className="max-md:block hidden">
        {data?.backgroundImageMobile?.url && (
          <Image
            src={data?.backgroundImageMobile?.url}
            alt={data?.backgroundImageMobile?.alt}
            fill
            className="w-full h-full object-cover !static"
            priority
          />
        )}
      </div>
      <div className="relative z-10 flex justify-end h-full items-center px-22 max-md:px-[20px] max-md:mt-[-100px] max-xl:justify-center overflow-hidden">
        <div className="max-w-[570px] w-full py-10">
          <motion.h2
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
            viewport={{ once: false, amount: 0.3 }}
            className="text-[30px] font-extrabold italic leading-[100%] tracking-[0%] text-[#2E2E2E] mb-2 max-md:text-[26px] max-md:font-normal max-md:mb-5"
          >
            {data?.heading}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
            viewport={{ once: false, amount: 0.3 }}
            className="text-[16px] font-normal leading-[165%] tracking-[0%] text-[#505050] mb-6 max-md:text-[14px]"
          >
            {data?.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
            viewport={{ once: false, amount: 0.3 }}
          >
            <Formik<FormValues>
              initialValues={{
                email: "",
                name: "",
                number: "",
                state: "",
                position: "",
                resume: null,
                terms: false
              }}
              validationSchema={validationSchema}
              onSubmit={handleSubmit}
            >
              {({ setFieldValue, values, errors, touched, isSubmitting }) => {
                const filteredStates = values.position
                  ? data.positionsStates.find(
                    (p: any) => p.title === values.position,
                  )?.stateLists || []
                  : [];
                return (
                  <Form className="space-y-6 contact-form">
                    <div className="flex flex-row gap-4 max-md:gap-2">
                      <div className="flex flex-col gap-0.5 w-1/2 relative">
                        {/* <Field
                          name="name"
                          type="text"
                          placeholder="Enter Name*"
                          className="bg-white border text-[#484848] border-[#B5B5B5] focus:outline-0 px-4 py-4 w-full max-md:text-[12px]"
                        /> */}
                        <Field name="name">
                          {({ field, form }: any) => (
                            <input
                              {...field}
                              placeholder="Enter Name*"
                              value={field.value}
                              onChange={(e) => {
                                form.setFieldValue(field.name, handleTextChange(e.target.value));
                              }}
                              onBlur={(e) => {
                                form.setFieldValue(field.name, handleTextBlur(e.target.value));
                                form.setFieldTouched(field.name, true);
                              }}
                              className="bg-white border text-[#484848] border-[#B5B5B5] focus:outline-0 px-4 py-4 w-full max-md:text-[12px]"
                            />
                          )}
                        </Field>

                        <ErrorMessage
                          name="name"
                          component="div"
                          className="text-[#EE1C25] text-sm mt-0 text-left max-md:text-[11px] absolute bottom-[-20px] left-0"
                        />
                      </div>
                      <div className="flex flex-col gap-0.5 w-1/2 relative">
                        <Field
                          name="number"
                          type="text"
                          placeholder="Mobile No.*"
                          maxLength={10}
                          onInput={(e: React.ChangeEvent<HTMLInputElement>) => {
                            e.target.value = e.target.value
                              .replace(/\D/g, "")
                              .slice(0, 10);
                          }}
                          className="bg-white text-[#484848] border border-[#B5B5B5] focus:outline-0 px-4 py-4 w-full max-md:text-[12px]"
                        />
                        <ErrorMessage
                          name="number"
                          component="div"
                          className="text-[#EE1C25] text-sm mt-0 text-left max-md:text-[11px] absolute bottom-[-20px] left-0"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-0.5 w-full relative">
                      {/* <Field
                        type="email"
                        name="email"
                        placeholder="E-Mail Id*"
                        className="bg-white text-[#484848] border border-[#B5B5B5] focus:outline-0 px-4 py-4 w-full max-md:text-[12px]"
                      /> */}

                      <Field name="email">
                        {({ field, form }: any) => (
                          <input
                            {...field}
                            type="email"
                            placeholder="E-Mail ID*"
                            value={field.value}

                            // 🚫 Prevent space key
                            onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => {
                              if (e.key === " ") {
                                e.preventDefault();
                              }
                            }}

                            // 🚫 Also handle paste (important)
                            onPaste={(e: React.ClipboardEvent<HTMLInputElement>) => {
                              const pasteData = e.clipboardData.getData("text");
                              if (pasteData.includes(" ")) {
                                e.preventDefault();
                              }
                            }}

                            // ✅ Normal change handler
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                              form.setFieldValue(field.name, e.target.value);
                            }}

                            onBlur={(e: React.FocusEvent<HTMLInputElement>) => {
                              form.setFieldTouched(field.name, true);
                            }}

                            className="bg-white text-[#484848] border border-[#B5B5B5] focus:outline-0 px-4 py-4 w-full max-md:text-[12px]"
                          />
                        )}
                      </Field>
                      <ErrorMessage
                        name="email"
                        component="div"
                        className="text-[#EE1C25] text-sm mt-0 text-left max-md:text-[11px] absolute bottom-[-20px] left-0"
                      />
                    </div>

                    <div className="flex flex-col md:flex-row gap-4 max-md:gap-6">
                      {/* Position dropdown */}
                      <div className="w-1/2 max-md:w-full">
                        <CustomSelect
                          name="position"
                          value={values.position}
                          onChange={(name: string, value: string) => {
                            setFieldValue(name, value);
                            setFieldValue("state", ""); // reset state when position changes
                          }}
                          options={[
                            { name: "Function Applied for*", value: "" },
                            ...data.positionsStates.map((p: any) => ({
                              name: p.title,
                              value: p.title, // using ID gives stability
                            })),
                          ]}
                          error={
                            touched.position && errors.position
                              ? errors.position
                              : ""
                          }
                        />
                      </div>

                      {/* State dropdown */}
                      <div className="w-1/2 max-md:w-full">
                        <CustomSelect
                          name="state"
                          value={values.state}
                          onChange={setFieldValue}
                          options={[
                            { name: "State Applied for*", value: "" },
                            ...filteredStates.map((s: any) => ({
                              name: s.state.trim(),
                              value: s.state,
                            })),
                          ]}
                          error={
                            touched.state && errors.state ? errors.state : ""
                          }
                        />
                      </div>
                    </div>

                    <div className="relative">
                      <div className="w-full border border-[#B5B5B5] bg-[#EEEEEE] h-[148px] px-4 py-8 text-center text-gray-500 relative">
                        {!values.resume ? (
                          <>
                            <Image
                              src="/images/drag_icon.svg"
                              alt="Upload"
                              width={24}
                              height={24}
                              className="mx-auto mb-2"
                              priority
                            />
                            <p className="text-[#484848] mb-2 max-md:text-[14px] max-xl:hidden">
                              Drag and Drop your Resume
                            </p>
                            <p className="text-[#484848] mb-2 max-md:text-[14px] max-xl:block hidden">
                              Upload your Resume
                            </p>
                            <p className="text-sm text-[#484848] max-md:text-[12px]">
                              PDF, DOCX, DOC
                            </p>
                            <input
                              type="file"
                              accept=".pdf,.doc,.docx"
                              onChange={(e) => {
                                const file = e.currentTarget.files?.[0];
                                if (file) {
                                  // File type validation
                                  const allowedTypes = [
                                    "application/pdf",
                                    "application/msword",
                                    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
                                  ];
                                  if (!allowedTypes.includes(file.type)) {
                                    setResumeError(
                                      "Only PDF, DOC, and DOCX files are allowed.",
                                    );
                                    return;
                                  }

                                  // File size validation (example: 2MB limit)
                                  const maxSizeInBytes = 10 * 1024 * 1024; // 2MB
                                  if (file.size > maxSizeInBytes) {
                                    setResumeError(
                                      "File size should be less than 10MB.",
                                    );
                                    return;
                                  }

                                  // If valid, set the file in Formik
                                  setFieldValue("resume", file);
                                  setResumeError(null);
                                }
                              }}
                              className="absolute inset-0 opacity-0 cursor-pointer "
                            />
                          </>
                        ) : (
                          <div className="relative w-full">
                            <div className="flex w-full justify-center items-center py-[7]">
                              <div className="flex flex-col gap-2 justify-center text-center">
                                <Image
                                  src="/images/document_icon.png"
                                  alt="doc"
                                  width={40}
                                  height={40}
                                  className="mx-auto"
                                  priority
                                />
                                <p className="text-sm whitespace-nowrap overflow-hidden text-ellipsis w-[200px]">
                                  {values?.resume?.name}
                                </p>
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => setFieldValue("resume", null)}
                              className="absolute -top-5 -right-2 cursor-pointer"
                            >
                              <Image
                                src="/images/cross_icon.svg"
                                alt="Remove"
                                width={16}
                                height={16}
                                priority
                              />
                            </button>
                          </div>
                        )}
                      </div>
                      {resumeError ? (
                        <p className="error mt-0 text-[#EE1C25] text-sm max-md:text-[11px] absolute bottom-[-20px] left-0">
                          {resumeError}
                        </p>
                      ) : (
                        <ErrorMessage
                          name="resume"
                          component="div"
                          className="error mt-0 text-[#EE1C25] text-sm max-md:text-[11px] absolute bottom-[-20px] left-0"
                        />
                      )}
                    </div>

                    <div className="flex items-center gap-2 mt-2 max-md:mt-0 max-md:mb-4 relative">
                      <Field name="terms">
                        {({ field, form }: FieldProps) => (
                          <input
                            {...field}
                            type="checkbox"
                            id="terms-checkbox"
                            className="custom-checkbox w-4 h-4"
                            onChange={(e) => {
                              form.setFieldValue("terms", e.target.checked);
                              if (e.target.checked) {
                                window.open(
                                  "/images/revised-privacy-policy-eiil-19-02-2026.pdf",
                                  "_blank",
                                  "noopener,noreferrer",
                                );
                              }
                            }}
                          />
                        )}
                      </Field>

                      <label
                        htmlFor="terms-checkbox"
                        className="text-sm cursor-pointer text-black"
                      >
                        By checking, I accept the{" "}
                        <span className="text-[#EE1C25]">
                          Privacy Policy
                        </span>
                      </label>
                      <ErrorMessage
                        name="terms"
                        component="div"
                        className="text-[#EE1C25] text-[12px] absolute max-md:text-[11px] bottom-[-15px] max-md:left-0"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className={`btn_red !text-[16px] justify-center !font-semibold w-[180px] max-md:!text-[12px] flex items-center gap-2 transition-opacity duration-300 ${isSubmitting ? "opacity-50 cursor-not-allowed" : ""
                        }`}
                    >
                      {isSubmitting ? "Applying..." : "Apply Now"}
                    </button>
                    {successMessage && (
                      <div className="mt-4 text-green-600 font-medium bg-green-100 border border-green-300 px-4 py-2 rounded">
                        {successMessage}
                      </div>
                    )}

                    {errorMessage && (
                      <div className="mt-4 text-red-600 font-medium bg-red-100 border border-red-300 px-4 py-2 rounded">
                        {errorMessage}
                      </div>
                    )}
                  </Form>
                );
              }}
            </Formik>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
