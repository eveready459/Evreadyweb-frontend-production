import Image from "next/image";
import Link from "next/link";

export default function ReportsButtons({ data }: any) {
    return (
        <div className="flex gap-2 max-lg:flex-wrap max-lg:justify-center">
            <Link
                href={data?.quarterlyReports?.q1Report?.url || "#"}
                target="_blank"
                className={`flex items-center gap-2 !px-4 !text-[16px] !font-semibold leading-4 transition ${data?.quarterlyReports?.q1Report?.url
                    ? "btn_red shadow-[20px_20px_30px_0px_#EE1C2533]"
                    : "bg-[#212121] text-[#6d6d6d] cursor-not-allowed pointer-events-none py-5"
                    }`}
            >
                {`Download Report ${data?.quarterlyReports?.q1Label} FY ${data?.financialYear?.year}`}
                <Image
                    src="/images/pdf_icon.svg"
                    alt="Icon"
                    width={22}
                    height={22}
                    priority
                    className={data?.quarterlyReports?.q1Report?.url ? "opacity-100" : "opacity-40"}
                />
            </Link>
            <Link
                href={data?.quarterlyReports?.q2Report?.url || "#"}
                target="_blank"
                className={`flex items-center gap-2 !px-4 !text-[16px] !font-semibold leading-4 transition ${data?.quarterlyReports?.q2Report?.url
                    ? "btn_red shadow-[20px_20px_30px_0px_#EE1C2533]"
                    : "bg-[#212121] text-[#6d6d6d] cursor-not-allowed pointer-events-none py-2.5"
                    }`}
            >
                {`Download Report ${data?.quarterlyReports?.q2Label} FY ${data?.financialYear?.year}`}
                <Image
                    src="/images/pdf_icon.svg"
                    alt=""
                    width={22}
                    height={22}
                    priority
                    className={data?.quarterlyReports?.q2Report?.url ? "opacity-100" : "opacity-40"}
                />
            </Link>
            <Link
                href={data?.quarterlyReports?.q3Report?.url || "#"}
                target="_blank"
                className={`flex items-center gap-2 !px-4 !text-[16px] !font-semibold leading-4 transition ${data?.quarterlyReports?.q3Report?.url
                    ? "btn_red shadow-[20px_20px_30px_0px_#EE1C2533]"
                    : "bg-[#212121] text-[#6d6d6d] cursor-not-allowed pointer-events-none py-2.5"
                    }`}
            >
                {`Download Report ${data?.quarterlyReports?.q3Label} FY ${data?.financialYear?.year}`}
                <Image
                    src="/images/pdf_icon.svg"
                    alt=""
                    width={22}
                    height={22}
                    priority
                    className={data?.quarterlyReports?.q3Report?.url ? "opacity-100" : "opacity-40"}
                />
            </Link>
            <Link
                href={data?.quarterlyReports?.q4Report?.url || "#"}
                target="_blank"
                className={`flex items-center gap-2 !px-4 !text-[16px] !font-semibold leading-4 transition ${data?.quarterlyReports?.q4Report?.url
                    ? "btn_red shadow-[20px_20px_30px_0px_#EE1C2533]"
                    : "bg-[#212121] text-[#6d6d6d] cursor-not-allowed pointer-events-none py-2.5"
                    }`}
            >
                {`Download Report ${data?.quarterlyReports?.q4Label} FY ${data?.financialYear?.year}`}
                <Image
                    src="/images/pdf_icon.svg"
                    alt=""
                    width={22}
                    height={22}
                    priority
                    className={data?.quarterlyReports?.q4Report?.url ? "opacity-100" : "opacity-40"}
                />
            </Link>
        </div>
    );
}
