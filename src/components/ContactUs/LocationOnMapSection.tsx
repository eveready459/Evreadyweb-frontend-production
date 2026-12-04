import Image from "next/image";
import Link from "next/link";

interface LocationOnMapSectionProps {
  title: string;
  address: {
    val: string;
  }[];
  email: string;
  contactNo: string;
  faxNo: string;
  location: string;
}

const LocationOnMapSection = ({
  data,
}: {
  data: LocationOnMapSectionProps;
}) => {
  return (
    <>
      <div>
        <div className="w-full h-[491px] max-lg:h-auto max-lg:flex-col flex px-13 max-md:px-0 justify-between">
          <div className="w-[579px] max-xl:w-1/2 max-lg:w-full bg-[#EE1C25] p-12 max-lg:order-2 max-md:px-10 max-sm:px-[20px]">
            <h2 className="text-[40px] max-xl:text-[30px] max-sm:text-[20px] text-white font-extrabold leading-[100%] tracking-[0%] uppercase italic mb-5">
              {data.title}
            </h2>

            {/* Address */}
            <h4 className="text-[20px] max-sm:text-[16px] text-white font-bold leading-[100%] tracking-[0%] uppercase mb-1">
              Address
            </h4>
            <p className="text-[20px] max-sm:text-[16px] font-normal text-white leading-[156%] tracking-[-2%] mb-4">
              {data.address.map((line: { val: string }, idx: number) => (
                <span key={idx}>
                  {line?.val}
                  <br />
                </span>
              ))}
            </p>

            {/* Email */}
            <div className="w-full">
              <h4 className="text-[20px] max-sm:text-[16px] text-white font-bold leading-[100%] tracking-[0%] uppercase mb-1">
                Email
              </h4>
              <Link
                href={`mailto:${data.email}`}
                className="text-[20px] max-sm:text-[16px] font-normal text-white leading-[156%] tracking-[-2%] mb-4 block"
              >
                {data.email}
              </Link>
            </div>

            {/* Contact No */}
            <div className="w-full">
              <h4 className="text-[20px] max-sm:text-[16px] text-white font-bold leading-[100%] tracking-[0%] uppercase mb-1">
                Contact No
              </h4>
              <Link
                href={`tel:${data.contactNo}`}
                className="text-[20px] max-sm:text-[16px] font-normal text-white leading-[156%] tracking-[-2%] mb-4 block"
              >
                {data.contactNo}
              </Link>
            </div>

            {/* CIN */}
            <div className="w-full">
              <h4 className="text-[20px] max-sm:text-[16px] text-white font-bold leading-[100%] tracking-[0%] uppercase mb-1">
                CIN 
              </h4>
              <p className="text-[20px] font-normal text-white leading-[156%] tracking-[-2%]">
                L31402WB1934PLC007993
              </p>
            </div>
          </div>
          <div className="flex-1 max-xl:w-1/2 max-lg:w-full max-lg:h-[400px] relative max-lg:order-1">
            <iframe
              src={data?.location}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              className="max-lg:h-[400px]"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </>
  );
};

export default LocationOnMapSection;
