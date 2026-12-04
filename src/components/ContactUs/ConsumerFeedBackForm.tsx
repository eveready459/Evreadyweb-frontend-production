"use client";
import { Formik, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import Image from "next/image";
import CustomSelect from "../common/CustomSelect";

const ConsumerFeedBackForm = () => {
  const products = [
    { productName: "Battery" },
    { productName: "Lighting" },
    { productName: "Appliances" },
  ];

  const validationSchema = Yup.object({
    name: Yup.string().required("Name is required"),
    city: Yup.string().required("City is required"),
    state: Yup.string().required("State is required"),
    mobile: Yup.string()
      .matches(/^[0-9]{10}$/, "Enter valid 10-digit number")
      .required("Mobile No. is required"),
    email: Yup.string().email("Invalid email").required("Email is required"),
    code: Yup.string().required("Verification code is required"),
  });

  return (
    <Formik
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
      }}
      validationSchema={validationSchema}
      onSubmit={(values) => {
        alert("Form submitted ✅");
      }}
    >
      {({ handleSubmit, values, setFieldValue, touched, errors }) => (
        <form onSubmit={handleSubmit} className="space-y-4 max-xl:space-y-4 max-w-[862px]">
          {/* Row 1 */}
          <div className="flex flex-row gap-4 max-md:gap-6 w-full text-white max-md:flex-wrap">
            <div className="relative w-[calc(33.33%-11px)] max-xl:w-[calc(33.33%-8px)] max-md:w-full">
              <Field
                name="name"
                placeholder="Enter Name*"
                className="w-full bg-white h-[57px] border px-[17px] border-[#b5b5b5] text-black text-[16px] focus:outline-none"
              />
              <ErrorMessage
                name="name"
                component="div"
                className="text-[#EE1C25] text-[12px] max-md:text-[11px] absolute bottom-[-20px] left-0"
              />
            </div>

            <div className="relative w-[calc(33.33%-11px)] max-xl:w-[calc(33.33%-8px)] max-md:w-full">
              <Field
                name="address"
                placeholder="Enter Address"
                className="w-full bg-white h-[57px] border px-[17px] border-[#b5b5b5] text-black text-[16px] focus:outline-none"
              />
            </div>

           <div className="relative w-[calc(33.33%-11px)] max-xl:w-[calc(33.33%-8px)] max-md:w-full">
              <Field
                name="city"
                placeholder="Enter City*"
                className="w-full bg-white h-[57px] border px-[17px] border-[#b5b5b5] text-black text-[16px] focus:outline-none"
              />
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
              <Field
                name="state"
                placeholder="Enter State*"
                className="w-full bg-white h-[57px] border px-[17px] border-[#b5b5b5] text-black text-[16px] focus:outline-none"
              />
              <ErrorMessage
                name="state"
                component="div"
                className="text-[#EE1C25] text-[12px] max-md:text-[11px] absolute bottom-[-20px] left-0"
              />
            </div>

            <div className="relative w-[calc(33.33%-11px)] max-xl:w-[calc(33.33%-8px)] max-md:w-full">
              <Field
                name="pincode"
                placeholder="Enter Pin Code"
                className="w-full bg-white h-[57px] border px-[17px] border-[#b5b5b5] text-black text-[16px] focus:outline-none"
              />
            </div>

            <div className="relative w-[calc(33.33%-11px)] max-xl:w-[calc(33.33%-8px)] max-md:w-full">
              <Field
                name="mobile"
                placeholder="Mobile No.*"
                className="w-full bg-white h-[57px] border px-[17px] border-[#b5b5b5] text-black text-[16px] focus:outline-none"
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
              <Field
                name="email"
                placeholder="E-Mail ID*"
                className="w-full bg-white h-[57px]  border px-[17px] border-[#b5b5b5] text-black text-[16px] focus:outline-none"
              />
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
                  ...products.map((p) => ({
                    name: p.productName,
                    value: p.productName,
                  })),
                ]}
                error={touched.product && errors.product ? errors.product : ""}
              />
            </div>
          </div>

          {/* Row 4 - Captcha */}
          <div className="flex flex-row gap-4 w-full text-white max-lg:flex-wrap">
            <div className="relative w-[calc(33.33%-11px)] max-sm:w-[calc(50%-11px)]">
              <Field
                name="code"
                placeholder="Verification Code*"
                className="w-full border flex-1 bg-[white] border-[#b5b5b5] px-5 py-3 text-black h-[58px] text-[16px] max-md:text-[14px] font-normal leading-[105%] tracking-[-4%] focus:outline-none placeholder:text-white placeholder:opacity-100"
              />
              <ErrorMessage
                name="code"
                component="div"
                className="text-[#EE1C25] text-[12px] max-md:text-[11px] absolute bottom-[-20px] left-0"
              />
            </div>
            <div className="w-[calc(33.33%-11px)] max-lg:w-1/2 max-sm:w-[calc(50%-11px)]">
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
                    src="/images/refresh_black.svg"
                    alt=""
                    width={16}
                    height={16}
                    priority
                    quality={100}
                  />
                  <span className="text-[16px] max-md:text-[14px] font-bold text-[#EE1C25] leading-[105%] tracking-[-4%]">Change Image</span>
                </a>
              </div>
            </div>
          </div>

          {/* Submit */}
          <div>
            <button
              type="submit"
              className=" btn_red"
            >
              Apply Now
            </button>
          </div>
        </form>
      )}
    </Formik>
  );
};

export default ConsumerFeedBackForm;
