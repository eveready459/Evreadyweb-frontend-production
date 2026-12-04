"use client";
import { useState, useEffect } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import CustomSelect from "../common/CustomSelect";
import Image from "next/image";
import TermsPopup from "./TermsPopup";
import { motion } from "framer-motion";
import LexicalViewer from "@/components/common/LexicalViewer";
type StateOption = { stateName: string };
type CityOption = { cityName: string };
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
  // code: string;
  upload: File | null;
  terms: boolean;
}
type StateCity = {
  name: string;
  cities: string[];
};

export default function WarrantyForm({ data }: any) {
  const MotionForm = motion(Form);
  const [showTerms, setShowTerms] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [uploadError, setUploadError] = useState<string | null>(null);

  const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const today = new Date().toISOString().split("T")[0]; // YYYY-MM-DD

  const stateCityData: StateCity[] = [
    {
      name: "Andhra Pradesh",
      cities: ["Visakhapatnam", "Vijayawada", "Guntur", "Tirupati"],
    },
    { name: "Arunachal Pradesh", cities: ["Itanagar", "Pasighat", "Ziro"] },
    { name: "Assam", cities: ["Guwahati", "Dibrugarh", "Silchar"] },
    { name: "Bihar", cities: ["Patna", "Gaya", "Bhagalpur"] },
    { name: "Chhattisgarh", cities: ["Raipur", "Bilaspur", "Durg"] },
    { name: "Delhi (NCT)", cities: ["New Delhi"] },
    { name: "Goa", cities: ["Panaji", "Margao"] },
    { name: "Gujarat", cities: ["Ahmedabad", "Surat", "Vadodara", "Rajkot"] },
    { name: "Haryana", cities: ["Chandigarh", "Gurugram", "Faridabad"] },
    { name: "Himachal Pradesh", cities: ["Shimla", "Manali", "Dharamsala"] },
    { name: "Jharkhand", cities: ["Ranchi", "Jamshedpur", "Dhanbad"] },
    { name: "Karnataka", cities: ["Bengaluru", "Mysuru", "Mangalore"] },
    { name: "Kerala", cities: ["Thiruvananthapuram", "Kochi", "Kozhikode"] },
    { name: "Madhya Pradesh", cities: ["Bhopal", "Indore", "Gwalior"] },
    { name: "Maharashtra", cities: ["Mumbai", "Pune", "Nagpur", "Nashik"] },
    { name: "Odisha", cities: ["Bhubaneswar", "Cuttack", "Rourkela"] },
    { name: "Punjab", cities: ["Amritsar", "Ludhiana", "Jalandhar"] },
    { name: "Rajasthan", cities: ["Jaipur", "Jodhpur", "Udaipur"] },
    { name: "Tamil Nadu", cities: ["Chennai", "Coimbatore", "Madurai"] },
    { name: "Telangana", cities: ["Hyderabad", "Warangal"] },
    { name: "Uttar Pradesh", cities: ["Lucknow", "Kanpur", "Varanasi"] },
    { name: "Uttarakhand", cities: ["Dehradun", "Nainital"] },
    { name: "West Bengal", cities: ["Kolkata", "Howrah", "Siliguri"] },
  ];

  const product: ProductOption[] = [
    { productName: "EV Charging Cable-3A" },
    { productName: "EV Mobile Charger-12W" },
    { productName: "EV Power Bank 10K mAh Magsafe 30UP" },
    { productName: "EV Power Bank 20K mAh builtin-cable 20UP" },
  ];

  const SUPPORTED_FORMATS = ["application/pdf", "application/msword"];

  // Set FILE_SIZE correctly to 10 MB
  const FILE_SIZE = 10 * 1024 * 1024; // 10MB

  const validationSchema = Yup.object({
    name: Yup.string().required("Name is required."),
    mobile: Yup.string()
      .required("Mobile number is required.")
      .matches(/^[6-9]\d{9}$/, "Please enter valid mobile no."),
    email: Yup.string()
      .email("Invalid email address.")
      .required("Email is required.")
      .matches(
        emailPattern,
        "Email must include a valid domain (e.g. .com, .org)."
      ),
    state: Yup.string().required("State is required."),
    city: Yup.string().required("City is required."),
    pincode: Yup.string().required("Pincode is required."),
    serial: Yup.string().required("Serial Number is required."),
    purchaseDate: Yup.date().required("Purchase date is required."),
    product: Yup.string().required("Product is required."),
    // code: Yup.string().required('Verification code is required'),
    terms: Yup.boolean().oneOf([true], "Please accept terms & conditions."),
    upload: Yup.mixed<File>()
      .nullable()
      .required("Product Invoice \ Bill is required.")
      .test(
        "fileSize",
        "File size must be less than 10MB.",
        (value) => !value || (value instanceof File && value.size <= FILE_SIZE)
      )
      .test(
        "fileFormat",
        "Only PDF, DOC, DOCX allowed.",
        (value) =>
          !value ||
          (value instanceof File && SUPPORTED_FORMATS.includes(value.type))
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
      formData.append("_payload", JSON.stringify(rest));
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
          result?.message || "Something went wrong. Please try again."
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
          <LexicalViewer value={data?.description} />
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
            // code: '',
            terms: false,
          }}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ setFieldValue, values, touched, errors, isSubmitting }) => {
            const selectedState = stateCityData.find(
              (s) => s.name === values.state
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
                    <Field
                      name="name"
                      placeholder="Enter Name.*"
                      className="w-full border flex-1 bg-[#5a5a5a] border-[#b5b5b5] px-5 py-3 text-white h-[58px] max-lg:h-[54px] text-[16px] max-lg:text-[14px] font-normal leading-[105%] tracking-[-4%] focus:outline-none placeholder:text-white placeholder:opacity-100"
                    />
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
                    <Field
                      name="email"
                      placeholder="E-Mail ID.*"
                      className="w-full border flex-1 bg-[#5a5a5a] border-[#B5B5B5] px-5 py-3 text-white h-[58px] max-lg:h-[54px] text-[16px] max-lg:text-[14px] font-normal leading-[105%] tracking-[-4%] focus:outline-none placeholder:text-white"
                    />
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
                        ...stateCityData.map((s) => ({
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
                        ...cities.map((c) => ({ name: c, value: c })),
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
                <div className="flex flex-row gap-4 max-md:gap-6 w-full text-white max-md:flex-wrap max-md:mb-0">
                  <div className="w-[calc(33.33%-10px)] max-md:w-full">
                    <Field
                      name="serial"
                      placeholder="Serial Number*"
                      className="w-full border flex-1 bg-[#5a5a5a] border-[#b5b5b5] px-5 py-3 text-white h-[58px] max-lg:h-[54px] text-[16px] max-lg:text-[14px] font-normal leading-[105%] tracking-[-4%] focus:outline-none placeholder:text-white placeholder:opacity-100"
                    />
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

                  <div className="w-[calc(33.33%-10px)] max-md:w-full"></div>
                </div>

                {/* Row 4 */}
                <div className="flex flex-row gap-4 max-md:gap-6 w-full text-white max-md:flex-wrap mbcustom_selct">
                  {/* First div fixed 1/3 */}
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
                <div className="flex flex-row gap-4 max-md:gap-6 w-full text-white max-lg:flex-wrap">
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
                      <Image
                        src="/images/captcha.jpg"
                        alt=""
                        width={119}
                        height={57}
                        priority
                        quality={100}
                      />
                      <a href="#" className="flex gap-1 items-center">
                        <Image
                          src="/images/refresh_icon.svg"
                          alt=""
                          width={16}
                          height={16}
                          priority
                          quality={100}
                        />
                        Change Image
                      </a>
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
                    <LexicalViewer value={data?.note} />
                    {/* This is the only a registration form, to raise a claim within warranty period please write <br />
                                        to us on our registered email id <a href="mailto:consumercare@eveready.co.in" className='underline'>consumercare@eveready.co.in</a> */}
                  </div>
                  <div className="flex items-center gap-2 justify-end mt-2 max-md:mt-0 max-md:mb-4 max-md:order-1 relative min-w-[300px] max-md:min-w-full max-md:justify-start">
                    {/* <Field
                      type="checkbox"
                      name="terms"
                      className="custom-checkbox w-4 h-4"
                    />
                    <span
                      className="text-sm text-gray-300 cursor-pointer underline"
                      onClick={() => setShowTerms(true)}
                    >
                      Terms & Conditions
                    </span> */}
                    <Field
                      type="checkbox"
                      name="terms"
                      className="custom-checkbox w-4 h-4"
                      id="terms-checkbox"
                    />
                    <span
                      className="text-sm text-gray-300 cursor-pointer underline ml-1"
                      onClick={() => setShowTerms(true)}
                    >
                      Terms & Conditions
                    </span>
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
          data={{ benefitDescription: "" }}
          setIsPopupOpen={setShowTerms}
        />
      )}
    </div>
  );
}
