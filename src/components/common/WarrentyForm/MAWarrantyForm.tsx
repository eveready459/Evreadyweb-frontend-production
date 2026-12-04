"use client";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Formik, Form, Field, ErrorMessage, FieldProps } from "formik";
import * as Yup from "yup";
import Image from "next/image";
import TermsPopup from "./TermsPopup";
import { motion } from "framer-motion";
import CustomSelect from "../CustomSelect";
import StateCityData from "../../../StatesJson/States.json";

type ProductOption = { productName: string };
interface FormValues {
  name: string;
  email: string;
  mobile: string;
  state: string;
  city: string;
  pincode: string;
  serial: string;
  purchaseDate: string;
  product: string;
  code: string;
  upload: File | null;
  terms: boolean;
}
type StateCity = {
  name: string;
  cities: { name: string; id: number }[];
};

export default function MAWarrantyForm({ data }: any) {
  const pathname = usePathname();
  const MotionForm = motion(Form);
  const randomString = Math.random().toString(36).slice(8);
  const [captcha, setCaptcha] = useState(randomString);
  const [text, setText] = useState("");
  const [mounted, setMounted] = useState(false);

  const [showTerms, setShowTerms] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [uploadError, setUploadError] = useState<string | null>(null);
  const paths = pathname.split("/").filter((path) => path);
  const productCategory = paths[paths.length - 1]
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  const refreshString = () => {
    setText("");
    setCaptcha(Math.random().toString(36).slice(8));
  };

  const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const today = new Date().toISOString().split("T")[0]; // YYYY-MM-DD

  const product: ProductOption[] = Array.isArray(data?.products)
    ? data.products
      .map((item: any) => ({ productName: item.title }))
      .filter(Boolean)
    : [];

  const SUPPORTED_FORMATS = [
    "application/pdf",
    "application/msword", // .doc
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document", // .docx
  ];

  // Set FILE_SIZE correctly to 10 MB
  const FILE_SIZE = 10 * 1024 * 1024; // 10MB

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
    state: Yup.string().required("State is required."),
    city: Yup.string().required("City is required."),
    pincode: Yup.string().required("Pincode is required."),
    serial: Yup.string()
      .trim()
      .matches(/^[A-Za-z0-9]{14}$/, "Serial Number must be 14 characters and alphanumeric.")
      .required("Serial Number is required."), purchaseDate: Yup.date().required("Purchase date is required."),
    product: Yup.string().required("Product is required."),
    code: Yup.string()
      .required("Verification code is required")
      .test((value) => value == captcha),
    terms: Yup.boolean().oneOf([true], "Please accept terms & conditions."),
    upload: Yup.mixed<File>()
      .nullable()
      .required("Product Invoice \ Bill is required.")
      .test(
        "fileSize",
        "File size must be less than 10MB.",
        (value) => !value || (value instanceof File && value.size <= FILE_SIZE),
      )
      .test(
        "fileFormat",
        "Only PDF, DOC, DOCX allowed.",
        (value) =>
          !value ||
          (value instanceof File && SUPPORTED_FORMATS.includes(value.type)),
      ),
  });

  const handleSubmit = async (values: FormValues, actions: any) => {
    try {
      if (!values.upload) {
        setErrorMessage("Product Invoice \ Bill is required.");
        return;
      }

      const formData = new FormData();
      const { upload, ...rest } = values;
      const dataWithCategory = {
        ...rest,
        productCategory,
      };
      formData.append("_payload", JSON.stringify(dataWithCategory));
      if (upload) {
        formData.append("file", upload);
      }
      const response = await fetch(`${process.env.API_ENDPOINT}/warrentyForm`, {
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
    <div
      id="mbform"
      className="bg-[#484848] flex items-center justify-center py-18 max-md:py-15 warranty_form_wrap max-xl:px-5 max-md:px-2 mb-acc-form"
    >
      <div className="w-full text-white max-w-[1177px]">
        <motion.h2
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
          viewport={{ once: false, amount: 0.3 }}
          className="text-[#FFFFFF] text-[54px] max-xl:text-[35px] max-lg:text-[34px] italic font-normal leading-[105%] tracking-[-1%] uppercase text-center mb-4"
        >
          {data?.heading}
        </motion.h2>
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
          viewport={{ once: false, amount: 0.3 }}
          className="text-[#FFFFFF] text-[16px] max-lg:text-[14px] font-normal leading-[165%] tracking-[-1%] text-center mb-8"
        >
          Online registration needs to be done within 1 week of purchase. Fields
          marked with * are mandatory.
        </motion.div>

        <Formik<FormValues>
          initialValues={{
            name: "",
            mobile: "",
            email: "",
            state: "",
            city: "",
            pincode: "",
            serial: "",
            purchaseDate: "",
            product: "",
            upload: null,
            code: "",
            terms: false,
          }}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ setFieldValue, values, touched, errors, isSubmitting }) => {
            const selectedState = StateCityData.find(
              (s) => s.name === values.state,
            );
            const cities = selectedState ? selectedState.cities : [];

            return (
              <MotionForm
                initial={{ opacity: 0, x: 0 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, ease: "easeOut", delay: 0.3 }}
                viewport={{ once: false, amount: 0.3 }}
                className="space-y-6 max-md:space-y-6"
              >
                {/* Row 1 */}
                <div className="flex flex-row gap-4 max-md:gap-6 w-full text-white max-md:flex-wrap">
                  <div className="w-[calc(33.33%-10px)] max-md:w-full">
                    {/* <Field
                      name="name"
                      placeholder="Enter Name.*"
                      className="w-full border flex-1 bg-[#5a5a5a] border-[#b5b5b5] px-5 py-3 text-white h-[58px] max-lg:h-[54px] text-[16px] max-lg:text-[14px] font-normal leading-[105%] tracking-[-4%] focus:outline-none placeholder:text-white placeholder:opacity-100"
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
                          className="w-full border flex-1 bg-[#5a5a5a] border-[#b5b5b5] px-5 py-3 text-white h-[58px] max-lg:h-[54px] text-[16px] max-lg:text-[14px] font-normal leading-[105%] tracking-[-4%] focus:outline-none placeholder:text-white placeholder:opacity-100"
                        />
                      )}
                    </Field>

                    <ErrorMessage
                      name="name"
                      component="div"
                      className="text-[#EE1C25] text-[12px] absolute max-md:text-[11px]"
                    />
                  </div>
                  <div className="w-[calc(33.33%-10px)] max-md:w-full">
                    <Field
                      name="mobile"
                      placeholder="Mobile No.*"
                      onInput={(e: React.ChangeEvent<HTMLInputElement>) => {
                        e.target.value = e.target.value
                          .replace(/\D/g, "")
                          .slice(0, 10);
                      }}
                      className="w-full border flex-1 bg-[#5a5a5a] border-[#B5B5B5] px-5 py-3 text-white h-[58px] max-lg:h-[54px] text-[16px] max-lg:text-[14px] font-normal leading-[105%] tracking-[-4%] focus:outline-none placeholder:text-white"
                    />
                    <ErrorMessage
                      name="mobile"
                      component="div"
                      className="text-[#EE1C25] text-[12px] absolute max-md:text-[11px]"
                    />
                  </div>
                  <div className="w-[calc(33.33%-10px)] max-md:w-full">
                    {/* <Field
                      name="email"
                      placeholder="E-Mail ID.*"
                      className="w-full border flex-1 bg-[#5a5a5a] border-[#B5B5B5] px-5 py-3 text-white h-[58px] max-lg:h-[54px] text-[16px] max-lg:text-[14px] font-normal leading-[105%] tracking-[-4%] focus:outline-none placeholder:text-white"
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

                          className="w-full border flex-1 bg-[#5a5a5a] border-[#B5B5B5] px-5 py-3 text-white h-[58px] max-lg:h-[54px] text-[16px] max-lg:text-[14px] font-normal leading-[105%] tracking-[-4%] focus:outline-none placeholder:text-white"
                        />
                      )}
                    </Field>
                    <ErrorMessage
                      name="email"
                      component="div"
                      className="text-[#EE1C25] text-[12px] absolute max-md:text-[11px]"
                    />
                  </div>
                </div>

                {/* Row 2 */}
                <div className="flex flex-row gap-4 max-md:gap-6 w-full text-white max-md:flex-wrap mbcustom_selct">
                  <div className="w-[calc(33.33%-10px)] max-md:w-full">
                    <CustomSelect
                      name="state"
                      value={values.state}
                      onChange={setFieldValue}
                      options={[
                        { name: "Select State*", value: "" },
                        ...StateCityData.map((s) => ({
                          name: s.name,
                          value: s.name,
                        })),
                      ]}
                      error={touched.state && errors.state ? errors.state : ""}
                    />
                  </div>
                  <div className="w-[calc(33.33%-10px)] max-md:w-full">
                    <CustomSelect
                      name="city"
                      value={values.city}
                      onChange={setFieldValue}
                      options={[
                        { name: "Select City*", value: "" },
                        ...cities.map((c) => ({ name: c.name, value: c.name })),
                      ]}
                      error={touched.city && errors.city ? errors.city : ""}
                    />
                  </div>
                  <div className="w-[calc(33.33%-10px)] max-md:w-full">
                    <Field
                      name="pincode"
                      placeholder="Pincode*"
                      onInput={(e: React.ChangeEvent<HTMLInputElement>) => {
                        e.target.value = e.target.value
                          .replace(/\D/g, "")
                          .slice(0, 6);
                      }}
                      className="w-full border flex-1 bg-[#5a5a5a] border-[#B5B5B5] px-5 py-3 text-white h-[58px] max-lg:h-[54px] text-[16px] max-lg:text-[14px] font-normal leading-[105%] tracking-[-4%] focus:outline-none placeholder:text-white"
                    />
                    <ErrorMessage
                      name="pincode"
                      component="div"
                      className="text-[#EE1C25] text-[12px] absolute max-md:text-[11px]"
                    />
                  </div>
                </div>

                {/* Row 3 */}
                <div className="flex flex-row gap-4 max-md:gap-6 w-full text-white max-md:flex-wrap mbcustom_selct">
                  <div className="w-[calc(33.33%-10px)] max-md:w-full">
                    {/* <Field
                      name="serial"
                      placeholder="Serial Number*"
                      className="w-full border flex-1 bg-[#5a5a5a] border-[#b5b5b5] px-5 py-3 text-white h-[58px] max-lg:h-[54px] text-[16px] max-lg:text-[14px] font-normal leading-[105%] tracking-[-4%] focus:outline-none placeholder:text-white placeholder:opacity-100"
                    /> */}
                    <Field name="serial">
                      {({ field, form }: any) => (
                        <input
                          {...field}
                          placeholder="Serial Number*"
                          maxLength={14}
                          className="w-full border flex-1 bg-[#5a5a5a] border-[#b5b5b5] px-5 py-3 text-white h-[58px] max-lg:h-[54px] text-[16px] max-lg:text-[14px] font-normal leading-[105%] tracking-[-4%] focus:outline-none placeholder:text-white placeholder:opacity-100"
                          onChange={(e) => {
                            const value = e.target.value
                              .replace(/[^A-Za-z0-9]/g, "") // allow only alphanumeric
                              .slice(0, 14); // enforce max length

                            form.setFieldValue(field.name, value);
                          }}
                        />
                      )}
                    </Field>
                    <ErrorMessage
                      name="serial"
                      component="div"
                      className="text-[#EE1C25] text-[12px] absolute max-md:text-[11px]"
                    />
                  </div>
                  <div className="w-[calc(33.33%-10px)] max-md:w-full relative">
                    <Field name="purchaseDate">
                      {({ field }: any) => (
                        <>
                          {!field.value && ( // show only when empty
                            <label
                              htmlFor="purchaseDate"
                              className="absolute left-[22px] top-1/2 -translate-y-1/2 bg-[#5a5a5a] text-white pointer-events-none text-[16px] max-lg:text-[14px]"
                            >
                              Date Of Purchase*
                            </label>
                          )}
                          <input
                            type="date"
                            id="purchaseDate"
                            max={today}
                            {...field}
                            className="w-full border flex-1 bg-[#5a5a5a] border-[#b5b5b5] px-5 py-3 text-white h-[58px] max-lg:h-[54px] text-[16px] max-lg:text-[14px] font-normal leading-[105%] tracking-[-4%] focus:outline-none placeholder:text-white placeholder:opacity-100 [color-scheme:dark]"
                          />
                        </>
                      )}
                    </Field>

                    <ErrorMessage
                      name="purchaseDate"
                      component="div"
                      className="text-[#EE1C25] text-[12px] absolute max-md:text-[11px]"
                    />
                  </div>

                  <div className="w-[calc(33.33%-10px)] max-md:w-full">
                    <CustomSelect
                      name="product"
                      value={values.product}
                      onChange={setFieldValue}
                      options={[
                        { name: "Product Name*", value: "" },
                        ...product.map((s) => ({
                          name: s.productName,
                          value: s.productName,
                        })),
                      ]}
                      error={
                        touched.product && errors.product ? errors.product : ""
                      }
                    />
                  </div>
                </div>

                {/* Row 4 */}
                <div className="flex flex-row gap-4 max-md:gap-6 w-full text-white max-md:flex-wrap mbcustom_selct">
                  {/* First div fixed 1/3 */}


                  {/* Second div fluid */}
                  <div className="flex-1 max-md:w-full relative">
                    <label
                      htmlFor="file-upload"
                      className="w-full border bg-[#5a5a5a] border-[#b5b5b5] text-white h-[58px] max-lg:h-[54px] text-[16px] max-lg:text-[14px] font-normal leading-[105%] tracking-[-4%] flex items-center justify-between cursor-pointer"
                    >
                      <span className="truncate px-5 py-3">
                        {/* {values.file ? values?.file?.name : "Upload Bill / Invoice*"} */}
                        {/* {values.upload ? values?.upload : "Upload Bill / Invoice*"} */}
                        {values.upload
                          ? values.upload.name
                          : "Upload Bill / Invoice*"}
                      </span>
                      <span className="ml-4 bg-[#EE1C25] text-white px-6 py-4 h-[58px] max-lg:h-[54px] leading-[28px] -mr-[1px] flex items-center">
                        Browse File
                      </span>
                    </label>

                    <input
                      id="file-upload"
                      type="file"
                      name="upload"
                      accept=".pdf,.doc,.docx"
                      onChange={(e) =>
                        setFieldValue("upload", e.currentTarget.files?.[0])
                      }
                      className="hidden"
                    />

                    <ErrorMessage
                      name="upload"
                      component="div"
                      className="text-[#EE1C25] text-[12px] absolute max-md:text-[11px] mt-1 max-md:bottom-[-20px]"
                    />

                    <p className="text-xs text-gray-400 flex justify-end mt-1 max-lg:max-w-[60%] max-md:max-w-[100%] max-lg:ml-auto max-md:justify-start">
                      You can upload only .pdf, .doc, .docx file of size within
                      2MB.
                    </p>
                  </div>
                </div>

                {/* Row 5 */}
                <div className="flex flex-row gap-4 max-md:gap-6 w-full text-white max-lg:flex-wrap items-center">
                  <div className="w-[calc(33.33%-10px)] max-md:w-full">
                    <Field
                      name="code"
                      placeholder="Verification Code*"
                      className="w-full border flex-1 bg-[#5a5a5a] border-[#b5b5b5] px-5 py-3 text-white h-[58px] max-lg:h-[54px] text-[16px] max-lg:text-[14px] font-normal leading-[105%] tracking-[-4%] focus:outline-none placeholder:text-white placeholder:opacity-100"
                    />
                    <ErrorMessage
                      name="code"
                      component="div"
                      className="text-[#EE1C25] text-[12px] absolute max-md:text-[11px]"
                    />
                  </div>
                  <div className="w-1/3 max-lg:w-1/2 max-md:w-full">
                    <div className="flex gap-3">
                      {/* <Image
                        src="/images/captcha.jpg"
                        alt=""
                        width={119}
                        height={57}
                        priority
                        quality={100}
                      /> */}
                      <h3 className="text-[18px] bg-[#ee1c25] text-white p-4 text-left max-md:text-sm tracking-[2px]">
                        {captcha}
                      </h3>
                      <button
                        onClick={refreshString}
                        className="flex gap-1 items-center cursor-pointer"
                      >
                        <Image
                          src="/images/refresh_icon.svg"
                          alt=""
                          width={16}
                          height={16}
                          priority
                          quality={100}
                        />
                        Change Image
                      </button>
                    </div>
                  </div>
                  <div className="w-1/3 max-lg:w-full">
                    <div className="flex gap-4 justify-end max-lg:justify-start">
                      <button
                        type="reset"
                        className="btn_grey !px-15 max-xl:!px-10 max-md:!text-[14px]"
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

                <div className="w-full flex justify-between items-start max-md:flex-wrap">
                  <div className="text-[#FFF]  max-md:order-2 text-[16px] max-lg:text-[14px] font-normal leading-[165%] tracking-[0%] w-[60%] max-md:w-[100%]">
                    {/* <LexicalViewer value={data?.note} /> */}
                    This is the only a registration form, to raise a claim
                    within warranty period please write <br />
                    to us on our registered email id{" "}
                    <a
                      href="mailto:consumercare@eveready.co.in"
                      className="underline"
                    >
                      consumercare@eveready.co.in
                    </a>
                  </div>
                  <div className="flex items-center gap-2 justify-end mt-2 max-md:mt-0 max-md:mb-4 max-md:order-1 relative min-w-[300px] max-md:min-w-full max-md:justify-start">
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
                              window.open("/images/revised-privacy-policy-eiil-19-02-2026.pdf", "_blank", "noopener,noreferrer");
                            }
                          }}
                        />
                      )}
                    </Field>

                    <label
                      htmlFor="terms-checkbox"
                      className="text-sm cursor-pointer text-gray-300"
                    >
                      By checking, I accept the <span className="text-[#EE1C25] underline">Privacy Policy</span>
                    </label>
                    {/* <span
                      className="text-sm text-gray-300"
                      onClick={() => setShowTerms(true)}
                    >
                      <a
                        href="/privacy-policy"
                        className="underline"
                        target="_blank"
                      >
                        Privacy Policy
                      </a>
                    </span> */}
                    <ErrorMessage
                      name="terms"
                      component="div"
                      className="text-[#EE1C25] text-[12px] absolute max-md:text-[11px] bottom-[-15px] max-md:left-0"
                    />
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
              </MotionForm>
            );
          }}
        </Formik>
      </div>

      {showTerms && (
        <TermsPopup
          data={data?.terms_conditions}
          setIsPopupOpen={setShowTerms}
        />
      )}
    </div>
  );
}
