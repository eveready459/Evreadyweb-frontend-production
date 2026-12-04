"use client";

import { subscribeNewsletter } from "@/lib/api/api.service";
import { Formik, Form, Field, ErrorMessage, FieldProps } from "formik";
import * as Yup from "yup";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

type content = {
  newsletter: string;
};

export default function NewsletterForm({ newsletter }: content) {
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [showPopup, setShowPopup] = useState(false);
  const [formValues, setFormValues] = useState<{ email: string } | null>(null);

  useEffect(() => {
    document.body.style.overflow = showPopup ? "hidden" : "auto";

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [showPopup]);

  const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  const handleFinalSubmit = async (values: {
    email: string;
    terms: boolean;
  }) => {
    setSuccessMessage("");
    setErrorMessage("");

    const { status, message } = await subscribeNewsletter({
      email: values?.email,
    });

    if (status === true) {
      setSuccessMessage(message || "Subscribed successfully!");
      setTimeout(() => {
        setSuccessMessage("");
      }, 5000);
    } else {
      setErrorMessage(message || "Subscription failed. Please try again.");
      setTimeout(() => {
        setErrorMessage("");
      }, 10000);
    }

    setShowPopup(false);
  };

  const validationSchema = Yup.object().shape({
    email: Yup.string()
      .email("Invalid email address.")
      .required("Email is required.")
      .matches(
        emailPattern,
        "Email must include a valid domain (e.g. .com, .org).",
      ),
  });

  const popupValidationSchema = Yup.object().shape({
    terms: Yup.boolean().oneOf([true], "You must accept the Privacy Policy."),
  });

  return (
    <div className="newsletter bg-white pt-12 px-[110px] max-md:px-[20px] max-md:pb-7">
      <div className="w-full mx-auto text-center bg-white text-black py-[50px] px-[30px] shadow-[0_0_100px_rgba(0,0,0,0.05)] max-md:text-left max-md:shadow-none max-md:px-0 max-md:py-3">
        <h2 className="text-[30px] leading-[45px] tracking-[-4%] font-normal mb-8 max-xl:text-[30px] max-lg:leading-[35px] max-md:text-[18px] max-md:leading-[26px] max-md:mb-4">
          {newsletter}
        </h2>

        <Formik
          initialValues={{ email: "" }}
          validationSchema={validationSchema}
          onSubmit={(values) => {
            setFormValues(values);
            setShowPopup(true);
          }}
        >
          {({ isValid, dirty }) => (
            <Form className="flex flex-col items-center justify-center gap-2 relative">
              <div className="w-full max-w-[650px] flex mx-auto">
                <div className="w-full flex gap-3 max-md:flex-col max-md:justify-center max-md:text-center relative">
                  {/* <Field
                    name="email"
                    type="email"

                    placeholder="Email Address"
                    className="w-full border flex-1 border-[#B3B3B3] px-5 py-5 max-md:py-3 h-[60px] text-sm focus:outline-none shadow-md max-md:w-[calc(100%-100px)] max-md:h-[42.4px] max-md:shadow-none"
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

                        className="w-full border flex-1 border-[#B3B3B3] px-5 py-5 max-md:py-3 h-[60px] text-sm focus:outline-none shadow-md max-md:w-[calc(100%-100px)] max-md:h-[42.4px] max-md:shadow-none"
                      />
                    )}
                  </Field>
                  <button
                    type="submit"
                    className={`h-[60px] w-[183px] text-center justify-center leading-[38px] btn_red max-md:leading-[1] max-md:mx-auto max-md:!absolute max-md:right-0 max-md:!px-[10px] max-md:!py-[13px] max-md:w-[100px] max-md:!text-[12px] max-md:h-[42.4px] ${!isValid || !dirty
                      ? ""
                      : "bg-[#EE1C25] hover:bg-black cursor-pointer"
                      }`}
                  >
                    Subscribe
                  </button>
                </div>
              </div>

              <div className="w-full max-w-[650px] flex absolute bottom-[-25px]">
                <ErrorMessage
                  name="email"
                  component="div"
                  className="text-[#EE1C25] text-sm mt-0 text-left"
                />
                {successMessage && (
                  <div className="text-green-600 text-sm mt-0 text-left">
                    {successMessage}
                  </div>
                )}
                {errorMessage && (
                  <div className="text-[#EE1C25] text-sm mt-0 text-left">
                    {errorMessage}
                  </div>
                )}
              </div>
            </Form>
          )}
        </Formik>
      </div>

      {showPopup && formValues && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60"
          onClick={() => setShowPopup(false)}
        >
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="relative bg-white w-full max-w-[500px] p-5 max-lg:p-4 z-50 border-4 border-[#EE1C25]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute top-0 right-0 z-20 bg-[#EE1C25] text-white w-10 max-lg:w-8 h-10 max-lg:h-8 flex items-center justify-center cursor-pointer"
              onClick={() => setShowPopup(false)}
            >
              <span className="transition-transform duration-500 hover:-rotate-180">
                ✕
              </span>
            </button>
            <div className="py-10 px-10 max-md:px-0 max-md:py-5">
              <h3 className="text-xl mb-4 font-medium">Confirm Subscription</h3>

              <Formik
                initialValues={{ terms: false }}
                validationSchema={popupValidationSchema}
                onSubmit={(values) =>
                  handleFinalSubmit({
                    email: formValues.email,
                    terms: values.terms,
                  })
                }
              >
                {() => (
                  <Form>
                    <div className="flex items-center gap-2 mt-2 relative">
                      <Field name="terms">
                        {({ field, form }: FieldProps) => (
                          <input
                            {...field}
                            type="checkbox"
                            id="terms-checkbox"
                            className="w-4 h-4"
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
                        <span className="text-[#EE1C25]">Privacy Policy</span>
                      </label>
                    </div>

                    <ErrorMessage
                      name="terms"
                      component="div"
                      className="text-[#EE1C25] text-[12px] mt-1"
                    />

                    <button
                      type="submit"
                      className="mt-10 w-full bg-[#EE1C25] hover:bg-black text-white py-3 btn_red text-center justify-center"
                    >
                      Confirm & Subscribe
                    </button>
                  </Form>
                )}
              </Formik>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
