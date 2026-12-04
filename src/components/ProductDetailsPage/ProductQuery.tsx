"use client";
import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Formik, Form, Field, ErrorMessage, FieldProps } from "formik";
import * as Yup from "yup";
import Image from "next/image";

type PopupProps = {
  data: any;
  setIsPopupOpen: (value: boolean) => void;
};

interface FormValues {
  name: string;
  email: string;
  mobile: string;
  city: string;
  pincode: string;
  comments: string;
  code: string;
  terms: boolean
}

export default function ProductQuery({ setIsPopupOpen, data }: PopupProps) {
  const popupRef = useRef<HTMLDivElement>(null);

  const randomString = Math.random().toString(36).slice(8);
  const [captcha, setCaptcha] = useState(randomString);
  const [text, setText] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [uploadError, setUploadError] = useState<string | null>(null);

  useEffect(() => {
    popupRef.current?.focus();
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  useEffect(() => {
    popupRef.current?.focus();
  }, []);

  const refreshString = () => {
    setText("");
    setCaptcha(Math.random().toString(36).slice(8));
  };

  const initialValues: FormValues = {
    name: "",
    email: "",
    mobile: "",
    pincode: "",
    city: "",
    comments: "",
    code: "",
    terms: false
  };

  const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  const validationSchema = Yup.object({
    name: Yup.string()
      .matches(/^[A-Za-z ]+$/, "Only alphabets are allowed.")
      .required("Name is required."),
    mobile: Yup.string()
      .required("Mobile number is required.")
      .matches(/^[6-9]\d{9}$/, "Please enter valid mobile no."),
    email: Yup.string()
      .email("Invalid email address.")
      .required("Email is required.")
      .matches(
        emailPattern,
        "Email must include a valid domain (e.g. .com, .org).",
      ),
    city: Yup.string().required("City is required."),
    pincode: Yup.string().required("Pincode is required."),
    comments: Yup.string().required("Comment is required."),
    code: Yup.string()
      .required("Verification code is required")
      .test(
        "is-valid-code",
        "Code is invalid.",
        (value) => {
          if (!value) return true;
          return value === captcha;
        }
      ),

    terms: Yup.boolean().oneOf([true], "Please accept terms & conditions."),

  });

  const handleSubmit = async (values: FormValues, actions: any) => {
    try {
      const formdata = { ...values, product: data };
      const response = await fetch(
        `${process.env.API_ENDPOINT}/productQueryForm`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `users API-Key ${process.env.ACCESS_KEY}`,
          },
          body: JSON.stringify(formdata),
        },
      );

      const result = await response.json();
      if (response.ok) {
        setSuccessMessage("Application submitted successfully!");
        setErrorMessage("");
        setTimeout(() => {
          setIsPopupOpen(false);
          actions.resetForm();
          refreshString()
        }, 3000);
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

  const handleTextChange = (value: string) => {
    return value
      .replace(/[^A-Za-z\s,\/&-]/g, "") // allow only A-Z, space, , / & -
      .replace(/\s+/g, " ")             // collapse multiple spaces
      .replace(/^ /, "");              // no leading space
  };

  const handleRequirementsChange = (value: string) => {
    return value
      .replace(/[^A-Za-z0-9\s,\/&-]/g, "") // allow A-Z, a-z, 0-9, space, , / & -
      .replace(/\s+/g, " ")                // collapse multiple spaces
      .replace(/^ /, "");                 // no leading space
  };

  const handleTextBlur = (value: string) => {
    return value.trimEnd(); // remove trailing spaces only
  };


  useEffect(() => {
    if (successMessage) {
      const timeout = setTimeout(() => setSuccessMessage(""), 5000);
      return () => clearTimeout(timeout);
    }
  }, [successMessage]);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/60 flex items-center justify-center z-[9999] px-4"
      >
        <motion.div
          ref={popupRef}
          id="popup-content"
          tabIndex={-1}
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{ duration: 0.4 }}
          className="bg-white text-black max-w-[740px] w-full py-4 px-8 relative z-50 border-4 border-[#EE1C25] min-h-[400px] max-h-[80vh] overflow-hidden max-md:p-4 max-md:pt-10 flex flex-col"
        >
          <button
            onClick={() => setIsPopupOpen(false)}
            className="absolute top-0 right-0 bg-[#EE1C25] text-white w-10 h-10 flex items-center justify-center cursor-pointer"
          >
            <span className="transition-transform duration-500 rotate-0 hover:-rotate-180">
              ✕
            </span>
          </button>

          <div className="relative z-10 p-10 max-md:p-0 h-full overflow-auto hide-scrollbar">
            <div className="w-full">
              <h2 className="text-[30px] font-extrabold italic leading-[100%] tracking-[0%] text-[#2E2E2E] mb-2 max-md:text-[26px] max-md:font-normal max-md:mb-5">
                Got a Query or Feedback to share?
              </h2>
              <p className="text-[16px] font-normal leading-[165%] tracking-[0%] text-[#505050] mb-6 max-md:text-[14px]">
                Fill in your details to help us serve you better.
              </p>

              <div>
                <Formik
                  initialValues={initialValues}
                  validationSchema={validationSchema}
                  onSubmit={handleSubmit}
                >
                  {({
                    setFieldValue,
                    values,
                    touched,
                    errors,
                    isSubmitting,
                  }) => (
                    <Form className="space-y-6 max-md:space-y-5 contact-form">
                      <div className="flex flex-row gap-4 max-md:gap-5 max-md:flex-wrap">
                        <div className="flex flex-col gap-0.5 w-1/2 max-md:w-full relative">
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
                            className="text-[#EE1C25] text-sm mt-0 text-left max-md:text-[11px] absolute bottom-[-20px] max-md:bottom-[-15px] left-0"
                          />
                        </div>
                        <div className="flex flex-col gap-0.5 w-1/2 max-md:w-full relative">
                          <Field
                            name="mobile"
                            type="text"
                            placeholder="Enter Mobile No.*"
                            maxLength={10}
                            onInput={(
                              e: React.ChangeEvent<HTMLInputElement>,
                            ) => {
                              e.target.value = e.target.value
                                .replace(/\D/g, "")
                                .slice(0, 10);
                            }}
                            className="bg-white text-[#484848] border border-[#B5B5B5] focus:outline-0 px-4 py-4 w-full max-md:text-[12px] !placeholder-[#484848]"
                          />
                          <ErrorMessage
                            name="mobile"
                            component="div"
                            className="text-[#EE1C25] text-sm mt-0 text-left max-md:text-[11px] absolute bottom-[-20px] max-md:bottom-[-15px] left-0"
                          />
                        </div>
                      </div>
                      <div className="flex flex-row gap-4 max-md:gap-5 max-md:flex-wrap">
                        <div className="flex flex-col gap-0.5 w-1/2 max-md:w-full relative">
                          {/* <Field
                            type="email"
                            name="email"
                            placeholder="Enter E-Mail ID*"
                            className="bg-white text-[#484848] border border-[#B5B5B5] focus:outline-0 px-4 py-4 w-full max-md:text-[12px] !placeholder-[#484848]"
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

                                className="bg-white text-[#484848] border border-[#B5B5B5] focus:outline-0 px-4 py-4 w-full max-md:text-[12px] !placeholder-[#484848]"
                              />
                            )}
                          </Field>

                          <ErrorMessage
                            name="email"
                            component="div"
                            className="text-[#EE1C25] text-sm mt-0 text-left max-md:text-[11px] absolute bottom-[-20px] max-md:bottom-[-15px] left-0"
                          />
                        </div>
                        <div className="flex flex-col gap-0.5 w-1/2 max-md:w-full relative">
                          {/* <Field
                            type="text"
                            name="city"
                            placeholder="Enter City*"
                            className="bg-white text-[#484848] border border-[#B5B5B5] focus:outline-0 px-4 py-4 w-full max-md:text-[12px] !placeholder-[#484848]"
                          /> */}
                          <Field name="city">
                            {({ field, form }: any) => (
                              <input
                                {...field}
                                placeholder="Enter City*"
                                value={field.value}
                                onChange={(e) => {
                                  form.setFieldValue(field.name, handleTextChange(e.target.value));
                                }}
                                onBlur={(e) => {
                                  form.setFieldValue(field.name, handleTextBlur(e.target.value));
                                  form.setFieldTouched(field.name, true);
                                }}
                                className="bg-white text-[#484848] border border-[#B5B5B5] focus:outline-0 px-4 py-4 w-full max-md:text-[12px] !placeholder-[#484848]"
                              />
                            )}
                          </Field>

                          <ErrorMessage
                            name="city"
                            component="div"
                            className="text-[#EE1C25] text-sm mt-0 text-left max-md:text-[11px] absolute bottom-[-20px] max-md:bottom-[-15px] left-0"
                          />
                        </div>
                      </div>
                      <div className="flex flex-row gap-6 max-md:gap-5 flex-wrap">
                        <div className="flex flex-col gap-0.5 w-full relative">
                          {/* <Field
                            name="pincode"
                            type="number"
                            placeholder="Enter Pin Code*"
                            className="bg-white border text-[#484848] border-[#B5B5B5] focus:outline-0 px-4 py-4 w-full max-md:text-[12px]"
                          /> */}
                          <Field
                            name="pincode"
                            placeholder="Pincode*"
                            onInput={(e: React.ChangeEvent<HTMLInputElement>) => {
                              e.target.value = e.target.value
                                .replace(/\D/g, "")
                                .slice(0, 6);
                            }}
                            className="bg-white border text-[#484848] border-[#B5B5B5] focus:outline-0 px-4 py-4 w-full max-md:text-[12px]"
                          />
                          <ErrorMessage
                            name="pincode"
                            component="div"
                            className="text-[#EE1C25] text-sm mt-0 text-left max-md:text-[11px] absolute bottom-[-20px] max-md:bottom-[-15px] left-0"
                          />
                        </div>
                        <div className="flex flex-col gap-0.5 w-full relative">
                          {/* <Field
                            as="textarea"
                            name="comments"
                            placeholder="Enter Comments*"
                            className="bg-white text-[#484848] border border-[#B5B5B5] focus:outline-0 px-4 py-4 w-full max-md:text-[12px] !placeholder-[#484848]"
                          /> */}
                          <Field name="comments">
                            {({ field, form }: any) => (
                              <textarea
                                {...field}
                                placeholder="Comments*"
                                value={field.value}
                                onChange={(e) => {
                                  form.setFieldValue(field.name, handleRequirementsChange(e.target.value));
                                }}
                                onBlur={(e) => {
                                  form.setFieldValue(field.name, handleTextBlur(e.target.value));
                                  form.setFieldTouched(field.name, true);
                                }}
                                className="bg-white text-[#484848] border border-[#B5B5B5] focus:outline-0 px-4 py-4 w-full max-md:text-[12px] !placeholder-[#484848]"
                              />
                            )}
                          </Field>

                          <ErrorMessage
                            name="comments"
                            component="div"
                            className="text-[#EE1C25] text-sm mt-0 text-left max-md:text-[11px] absolute bottom-[-20px] max-md:bottom-[-15px] left-0"
                          />
                        </div>
                      </div>
                      <div className="flex flex-row gap-4 max-md:gap-5 w-full text-white max-lg:flex-wrap items-center">
                        <div className="w-[calc(100%-30%)] max-lg:w-[50%] max-md:w-full relative">
                          <Field
                            name="code"
                            placeholder="Enter Verification Code*"
                            className="bg-white text-[#484848] border border-[#B5B5B5] focus:outline-0 px-4 py-4 w-full max-md:text-[12px] !placeholder-[#484848]"
                          />
                          <ErrorMessage
                            name="code"
                            component="div"
                            className="text-[#EE1C25] text-sm mt-0 text-left max-md:text-[11px] absolute bottom-[-20px] max-md:bottom-[-15px] left-0"
                          />
                        </div>
                        <div className="w-[45%] max-md:w-full">
                          <div className="flex gap-3">
                            <h3 className="text-[18px] bg-[#ee1c25] text-white p-4 text-left max-md:text-sm tracking-[2px] max-md:py-2">
                              {captcha}
                            </h3>
                            <button
                              onClick={refreshString}
                              className="flex gap-1 items-center cursor-pointer bg-black px-5 max-md:text-sm"
                            >
                              <Image
                                src="/images/refresh_icon.svg"
                                alt=""
                                width={16}
                                height={16}
                                priority
                                quality={100}
                              />
                              Change
                            </button>
                          </div>
                        </div>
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
                          className="text-[#EE1C25] text-sm mt-0 text-left max-md:text-[11px] absolute bottom-[-20px] max-md:bottom-[-15px] left-0"
                        />
                      </div>
                      <div>
                        <div className="w-full">
                          <div className="flex gap-4 justify-start">
                            <button
                              type="reset"
                              className="btn_grey !px-15 max-xl:!px-10 max-md:!text-[14px] !bg-black"
                            >
                              Reset
                            </button>
                            <button
                              type="submit"
                              disabled={isSubmitting}
                              className="btn_red !px-15 max-xl:!px-10 max-md:!text-[14px]"
                            >
                              Submit
                            </button>
                          </div>
                        </div>
                      </div>

                      {successMessage && (
                        <div className="mt-4 text-green-600 font-medium bg-green-100 border border-green-300 px-4 py-2 rounded text-[16px] max-md:text-[14px]">
                          {successMessage}
                        </div>
                      )}

                      {errorMessage && (
                        <div className="mt-4 text-red-600 font-medium bg-red-100 border border-red-300 px-4 py-2 rounded text-[16px] max-md:text-[14px]">
                          {errorMessage}
                        </div>
                      )}
                    </Form>
                  )}
                </Formik>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
