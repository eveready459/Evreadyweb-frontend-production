"use client";
import { useState, useEffect } from "react";
import { Formik, Field, ErrorMessage, Form, FieldProps } from "formik";
import * as Yup from "yup";
import Image from "next/image";
import CustomSelect from "../common/CustomSelect";

interface FormValues {
  name: string;
  email: string;
  mobile: string;
  state: string;
  city: string;
  pincode: string;
  address: string;
  product: string;
  code: string;
  terms: boolean;

}

type StateCity = {
  name: string;
  cities: string[];
};

const TabsComponent = ({ productlists, formTypes }: any) => {
  const randomString = Math.random().toString(36).slice(8);
  const [captcha, setCaptcha] = useState(randomString);
  const [text, setText] = useState("");

  const tabs = formTypes.map((form: any) => form.label);
  const products = productlists.map((product: any) => ({
    productName: product.title,
    id: product.id,
    status: product.status,
  }));
  const [activeTab, setActiveTab] = useState<string>(tabs[0]);

  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const refreshString = () => {
    setText("");
    setCaptcha(Math.random().toString(36).slice(8));
  };

  const validationSchema = Yup.object({
    name: Yup.string()
      .matches(/^[A-Za-z ]+$/, "Only alphabets are allowed.")
      .required("Name is required"),
    city: Yup.string()
      .matches(/^[A-Za-z ]+$/, "Only alphabets are allowed.")
      .required("City is required"),
    state: Yup.string()
      .matches(/^[A-Za-z ]+$/, "Only alphabets are allowed.")
      .required("State is required"),
    pincode: Yup.string().required("Pincode is required."),
    address: Yup.string().required("Address is required."),
    product: Yup.string().required("Product is required."),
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
    code: Yup.string().required("Verification code is required"),
    terms: Yup.boolean().oneOf([true], "Please accept terms & conditions."),

  });

  const handleSubmit = async (values: FormValues, actions: any) => {
    try {
      const data = { ...values, reason: activeTab };
      const response = await fetch(`${process.env.API_ENDPOINT}/feedbackForm`, {
        method: "POST",
        headers: {
          Authorization: `users API-Key ${process.env.ACCESS_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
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

  // Handle Text Change & Blur

  // const handleTextChange = (value: string) => {
  //   return value
  //     .replace(/^\s+/, "")     // remove leading spaces
  //     .replace(/\s{2,}/g, " "); // allow only one space between words
  // };

  const handleTextChange = (value: string) => {
  return value
    .replace(/[^A-Za-z\s,\/&-]/g, "") // allow only A-Z, space, , / & -
    .replace(/\s+/g, " ")             // collapse multiple spaces
    .replace(/^ /, "");              // no leading space
};

const handleAddressChange = (value: string) => {
  return value
    .replace(/[^A-Za-z0-9\s,\/&-]/g, "") // allow alphabets, numbers, space, , / & -
    .replace(/\s+/g, " ")                // collapse multiple spaces
    .replace(/^ /, "");                 // remove leading space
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
    <div className="w-full">
      <div className="flex space-x-8 max-sm:space-x-4 mb-6 overflow-x-auto scrollbar-hide cursor-grab active:cursor-grabbing">
        {tabs.map((tab: any) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`whitespace-nowrap text-[22px] max-lg:text-[18px] max-sm:text-[15px] font-black italic uppercase leading-[100%] tracking-[0%] cursor-pointer pb-4 transition-all duration-300 ease-in-out relative
              before:content-[''] before:w-full before:h-[1.5px] before:absolute before:bottom-0 before:left-0 before:transition-all before:duration-300
              ${activeTab === tab
                ? "text-[#EE1C25] before:bg-[#EE1C25]"
                : "text-[#A3A3A3] before:bg-transparent"
              }`}
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="mt-6">
        <Formik<FormValues>
          initialValues={{
            name: "",
            address: "",
            city: "",
            state: "",
            pincode: "",
            mobile: "",
            email: "",
            product: "",
            code: "",
            terms: false
          }}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ values, setFieldValue, touched, errors, isSubmitting }) => (
            <Form className="space-y-6 max-md:space-y-6 max-w-[862px]">
              {/* Row 1 */}
              <div className="flex flex-row gap-4 max-md:gap-6 w-full text-white max-md:flex-wrap">
                <div className="relative w-[calc(33.33%-11px)] max-xl:w-[calc(33.33%-8px)] max-md:w-full">
                  {/* <Field
                    name="name"
                    placeholder="Enter Name*"
                    onInput={(e: React.ChangeEvent<HTMLInputElement>) => {
                      e.target.value = e.target.value
                        .replace(/\s+/g, " ")  // collapse multiple spaces
                        .replace(/^ /, "");    // remove leading space
                    }}
                    onBlur={(e: React.FocusEvent<HTMLInputElement>) => {
                      e.target.value = e.target.value.trim();
                    }}
                    className="w-full bg-white h-[57px] border px-[17px] border-[#b5b5b5] text-black text-[16px] max-md:text-[14px] max-lg:h-[54px] focus:outline-none"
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
                        className="w-full bg-white h-[57px] border px-[17px] border-[#b5b5b5] text-black text-[16px] max-md:text-[14px] max-lg:h-[54px] focus:outline-none"
                      />
                    )}
                  </Field>
                  <ErrorMessage
                    name="name"
                    component="div"
                    className="text-[#EE1C25] text-[12px] max-md:text-[11px] absolute bottom-[-20px] left-0"
                  />
                </div>

                <div className="relative w-[calc(33.33%-11px)] max-xl:w-[calc(33.33%-8px)] max-md:w-full">
                  {/* <Field
                    name="address"
                    placeholder="Enter Address*"
                    onInput={(e: React.ChangeEvent<HTMLInputElement>) => {
                      e.target.value = e.target.value
                        .replace(/\s+/g, " ")  // collapse multiple spaces
                        .replace(/^ /, "");    // remove leading space
                    }}
                    onBlur={(e: React.FocusEvent<HTMLInputElement>) => {
                      e.target.value = e.target.value.trim();
                    }}
                    className="w-full bg-white h-[57px] border px-[17px] border-[#b5b5b5] text-black text-[16px] max-md:text-[14px] max-lg:h-[54px] focus:outline-none"
                  /> */}

                  <Field name="address">
                    {({ field, form }: any) => (
                      <input
                        {...field}
                        placeholder="Enter Address*"
                        value={field.value}
                        onChange={(e) => {
                          form.setFieldValue(field.name, handleAddressChange(e.target.value));
                        }}
                        onBlur={(e) => {
                          form.setFieldValue(field.name, handleTextBlur(e.target.value));
                          form.setFieldTouched(field.name, true);
                        }}
                        className="w-full bg-white h-[57px] border px-[17px] border-[#b5b5b5] text-black text-[16px] max-md:text-[14px] max-lg:h-[54px] focus:outline-none"
                      />
                    )}
                  </Field>
                  <ErrorMessage
                    name="address"
                    component="div"
                    className="text-[#EE1C25] text-[12px] max-md:text-[11px] absolute bottom-[-20px] left-0"
                  />
                </div>

                <div className="relative w-[calc(33.33%-11px)] max-xl:w-[calc(33.33%-8px)] max-md:w-full">
                  {/* <Field
                    name="city"
                    placeholder="Enter City*"
                    onInput={(e: React.ChangeEvent<HTMLInputElement>) => {
                      e.target.value = e.target.value
                        .replace(/\s+/g, " ")  // collapse multiple spaces
                        .replace(/^ /, "");    // remove leading space
                    }}
                    onBlur={(e: React.FocusEvent<HTMLInputElement>) => {
                      e.target.value = e.target.value.trim();
                    }}
                    className="w-full bg-white h-[57px] border px-[17px] border-[#b5b5b5] text-black text-[16px] max-md:text-[14px] max-lg:h-[54px] focus:outline-none"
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
                        className="w-full bg-white h-[57px] border px-[17px] border-[#b5b5b5] text-black text-[16px] max-md:text-[14px] max-lg:h-[54px] focus:outline-none"
                      />
                    )}
                  </Field>
                  <ErrorMessage
                    name="city"
                    component="div"
                    className="text-[#EE1C25] text-[12px] max-md:text-[11px] absolute bottom-[-20px] left-0"
                  />
                </div>
              </div>

              {/* Row 2 */}
              <div className="flex flex-row gap-4 max-md:gap-6 w-full text-white max-md:flex-wrap">
                <div className="relative w-[calc(33.33%-11px)] max-xl:w-[calc(33.33%-8px)] max-md:w-full">
                  {/* <Field
                    name="state"
                    placeholder="Enter State*"
                    onInput={(e: React.ChangeEvent<HTMLInputElement>) => {
                      e.target.value = e.target.value
                        .replace(/\s+/g, " ")  // collapse multiple spaces
                        .replace(/^ /, "");    // remove leading space
                    }}
                    onBlur={(e: React.FocusEvent<HTMLInputElement>) => {
                      e.target.value = e.target.value.trim();
                    }}
                    className="w-full bg-white h-[57px] border px-[17px] border-[#b5b5b5] text-black text-[16px] max-md:text-[14px] max-lg:h-[54px] focus:outline-none"
                  /> */}

                  <Field name="state">
                    {({ field, form }: any) => (
                      <input
                        {...field}
                        placeholder="Enter State*"
                        value={field.value}
                        onChange={(e) => {
                          form.setFieldValue(field.name, handleTextChange(e.target.value));
                        }}
                        onBlur={(e) => {
                          form.setFieldValue(field.name, handleTextBlur(e.target.value));
                          form.setFieldTouched(field.name, true);
                        }}
                        className="w-full bg-white h-[57px] border px-[17px] border-[#b5b5b5] text-black text-[16px] max-md:text-[14px] max-lg:h-[54px] focus:outline-none"
                      />
                    )}
                  </Field>
                  <ErrorMessage
                    name="state"
                    component="div"
                    className="text-[#EE1C25] text-[12px] max-md:text-[11px] absolute bottom-[-20px] left-0"
                  />
                </div>

                <div className="relative w-[calc(33.33%-11px)] max-xl:w-[calc(33.33%-8px)] max-md:w-full">
                  <Field
                    name="pincode"
                    placeholder="Enter Pin Code*"
                    onInput={(e: React.ChangeEvent<HTMLInputElement>) => {
                      e.target.value = e.target.value
                        .replace(/\D/g, "")
                        .slice(0, 6);
                    }}
                    className="w-full bg-white h-[57px] border px-[17px] border-[#b5b5b5] text-black text-[16px] max-md:text-[14px] max-lg:h-[54px] focus:outline-none"
                  />
                  <ErrorMessage
                    name="pincode"
                    component="div"
                    className="text-[#EE1C25] text-[12px] max-md:text-[11px] absolute bottom-[-20px] left-0"
                  />
                </div>

                <div className="relative w-[calc(33.33%-11px)] max-xl:w-[calc(33.33%-8px)] max-md:w-full">
                  <Field
                    name="mobile"
                    placeholder="Mobile No.*"
                    onInput={(e: React.ChangeEvent<HTMLInputElement>) => {
                      e.target.value = e.target.value
                        .replace(/\D/g, "")
                        .slice(0, 10);
                    }}
                    className="w-full bg-white h-[57px] border px-[17px] border-[#b5b5b5] text-black text-[16px] max-md:text-[14px] max-lg:h-[54px] focus:outline-none"
                  />
                  <ErrorMessage
                    name="mobile"
                    component="div"
                    className="text-[#EE1C25] text-[12px] max-md:text-[11px] absolute bottom-[-20px] left-0"
                  />
                </div>
              </div>

              {/* Row 3 */}
              <div className="flex flex-row gap-4 max-md:gap-6 w-full text-white max-md:flex-wrap">
                <div className="relative w-[calc(66.66%-7px)] max-xl:w-[calc(66.66%-4px)] max-lg:w-[calc(50%-5px)] max-md:w-full">
                  {/* <Field
                    name="email"
                    placeholder="E-Mail ID*"
                    onInput={(e: React.ChangeEvent<HTMLInputElement>) => {
                      e.target.value = e.target.value
                        .replace(/\s+/g, " ")  // collapse multiple spaces
                        .replace(/^ /, "");    // remove leading space
                    }}
                    onBlur={(e: React.FocusEvent<HTMLInputElement>) => {
                      e.target.value = e.target.value.trim();
                    }}
                    className="w-full bg-white h-[57px]  border px-[17px] border-[#b5b5b5] text-black text-[16px] max-md:text-[14px] max-lg:h-[54px] focus:outline-none"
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

                        className="w-full bg-white h-[57px] border px-[17px] border-[#b5b5b5] text-black text-[16px] max-md:text-[14px] max-lg:h-[54px] focus:outline-none"
                      />
                    )}
                  </Field>
                  <ErrorMessage
                    name="email"
                    component="div"
                    className="text-[#EE1C25] text-[12px] max-md:text-[11px] absolute bottom-[-20px] left-0"
                  />
                </div>

                <div className="relative w-[calc(33.33%-11px)] max-xl:w-[calc(33.33%-8px)] max-lg:w-[calc(50%-5px)] max-md:w-full">
                  <CustomSelect
                    name="product"
                    value={values.product}
                    onChange={setFieldValue}
                    options={[
                      { name: "Select Product Segment*", value: "" },
                      ...products.map((p: any) => ({
                        name: p.productName,
                        value: p.productName,
                      })),
                    ]}
                    error={
                      touched.product && errors.product ? errors.product : ""
                    }
                  />
                </div>
              </div>

              {/* Row 4 - Captcha */}
              <div className="flex flex-row gap-4 max-sm:gap-2 w-full text-white max-lg:flex-wrap">
                <div className="relative w-[calc(33.33%-11px)] max-sm:w-[calc(50%-11px)]">
                  <Field
                    name="code"
                    placeholder="Verification Code*"
                    className="w-full border flex-1 bg-[white] border-[#b5b5b5] px-5 py-3 text-black h-[58px] text-[16px] max-md:text-[14px] max-lg:h-[54px] max-md:text-[14px] font-normal leading-[105%] tracking-[-4%] focus:outline-none placeholder:text-white placeholder:opacity-100"
                  />
                  <ErrorMessage
                    name="code"
                    component="div"
                    className="text-[#EE1C25] text-[12px] max-md:text-[11px] absolute bottom-[-20px] left-0"
                  />
                </div>
                <div className="w-[calc(33.33%-11px)] max-lg:w-1/2 max-sm:w-[calc(50%-0px)]">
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
                      className="flex gap-1 items-center"
                    >
                      <Image
                        src="/images/refresh_black.svg"
                        alt=""
                        width={16}
                        height={16}
                        priority
                        quality={100}
                      />
                      <span className="text-[16px] max-md:text-[14px] font-bold text-[#EE1C25] leading-[105%] tracking-[-4%]">
                        Change Image
                      </span>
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
                  By checking, I accept the <span className="text-[#EE1C25]">Privacy Policy</span>
                </label>
                <ErrorMessage
                  name="terms"
                  component="div"
                  className="text-[#EE1C25] text-[12px] absolute max-md:text-[11px] bottom-[-15px] max-md:left-0"
                />
              </div>

              {/* Submit */}
              <div>
                <button
                  type="submit"
                  className=" btn_red"
                  disabled={isSubmitting}
                >
                  Apply Now
                </button>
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
  );
};

export default TabsComponent;
