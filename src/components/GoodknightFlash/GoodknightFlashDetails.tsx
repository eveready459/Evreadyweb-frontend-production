"use client";
import Image from "next/image";
import { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { liquidVaporiserMultiLanguagePages } from "@/lib/api/api.service";

const socialLinks = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/eveready.india/",
    icon: "/images/instagram-brands-solid-full.svg",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/eveready-industries-india-ltd/posts/?feedView=all",
    icon: "/images/square-linkedin-brands-solid-full.svg",
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/user/EvereadyIndia",
    icon: "/images/youtube-brands-solid-full.svg",
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/EvereadyIndia/",
    icon: "/images/facebook-f-brands-solid-full.svg",
  },
  {
    name: "X",
    href: "https://x.com/EvereadyIndia",
    icon: "/images/x-twitter-brands-solid-full.svg",
  },
];
type Lang = "en" | "hi" | "ml" | "ta" | "te" | "kn";

type ContentType = {
  chemical_composition: string;
  chemical_composition_heading: string;
  recommendation: string;
  direction_for_use: string;
  storage: string;
  disposal_of_container: string;
  precautions: string;
  systoms_of_poisoning: string;
  first_aid: string;
  antidote: string;
  caution: string;
  symbol: string;
  gtin: string;
  batchno: string;
  manufacturingDate: string;
  expiryDate: string;
  expiryDateValue: string;
  marketedBy: string;
  manufacturing_address: string;
  registration_certificate: string;
  pictograms: string;
  toll_free_number: string;
  email: string;
  website: string;
};

export type ProductionDetail = {
  gtin: number;
  batchNumber: string;
  date: number;
  id: string;
};

export type SlugItem = {
  value: string;
  id: string;
};

export interface LiquidVapouriserData {
  id: string;
  createdAt: string;
  updatedAt: string;
  published: "draft" | "published";

  Headings: {
    heading: string;
    subHeading: string;
  };

  chemicalComposition: {
    leftContent: string;
    rightContent: string;
    id: string;
  }[];

  recommendataion: string;
  directionsToUse: string;
  storage: string;

  FirstAidPoints: {
    points: string;
    id: string;
  }[];

  disposalOfContainers: {
    disposalPoints: string;
    id: string;
  }[];
  marketedBy: string;
  precautions: {
    precautionsPoints: string;
    id: string;
  }[];

  symptomsOfPoisoning: string;
  antidoteDetails: string;
  caution: string;
  address: {
    manufacturingAddress: {
      manufacturingAddressOne: string;
      manufacturingAddressTwo: string;
      manufacturingAddressThree: string;
      manufacturingAddressFour: string;
    };
    registrationCertificateNo: {
      registrationCertificateNoOne: string;
      registrationCertificateNoTwo: string;
      registrationCertificateNoThree: string;
    };
  };
  expiryDate: string;

  pictogramImage: {
    url: string;
    alt: string;
  };
  basicDetails: {
    tollFreeNumber: number;
    email: string;
    url: string;
  };

  productionDetails: ProductionDetail[];

  slug: SlugItem[];
}

export interface ProductManufacturingDetail {
  gtin: number;
  batchNumber: string;
  date: number;
  address: {
    manufacturingAddress: string;
    registrationCertificateNoDetails: string;
  };
}

export default function GoodknightFlashDetails() {
  const pathname = usePathname();
  const router = useRouter();
  const [liquidVapouriserdata, setLiquidVapouriserData] =
    useState<LiquidVapouriserData>();
  const [gtin, setGtin] = useState<string>("");
  const [date, setDate] = useState<string>("");
  const [batch, setBatch] = useState<string>("");
  const [manufacturingSite, setManufacturingSite] = useState<string>("");
  const [registrationNo, setRegistrationNo] = useState<string>("");

  const [lang, setLang] = useState<Lang>("en");
  const content: Record<Lang, ContentType> = {
    en: {
      chemical_composition: "Chemical Composition (w/w)",
      chemical_composition_heading: "Chemical Composition",
      recommendation: "Recommendation",
      direction_for_use: "Directions for Use",
      storage: "Storage",
      disposal_of_container: "Disposal of container",
      precautions: "Precautions",
      systoms_of_poisoning: "Symptoms of Poisoning",
      first_aid: "First Aid",
      antidote: "Antidote",
      caution: "Caution",
      symbol: "Symbol",
      gtin: "Global Trade Item Number (GTIN)",
      batchno: "Batch number",
      manufacturingDate: "Date of manufacturing",
      expiryDate: "Date of expiry",
      expiryDateValue: "Two years from Date of Manufacturing",
      marketedBy: "Marketed by",
      manufacturing_address: "Manufacturing Site Address",
      registration_certificate: "Registration Certificate no.",
      pictograms: "Pictograms",
      toll_free_number: "Toll Free Number",
      email: "Email",
      website: "Website",
    },
    hi: {
      chemical_composition: "रासायनिक संरचना (w/w)",
      chemical_composition_heading: "रासायनिक संरचना",
      recommendation: "सुझाव",
      direction_for_use: "उपयोग के लिए निर्देश",
      storage: "भंडारण",
      disposal_of_container: "कंटेनर का सुरक्षित निपटान",
      precautions: "सावधानियां",
      systoms_of_poisoning: "जहर के लक्षण",
      first_aid: "प्राथमिक उपचार",
      antidote: "प्रतिकारक उपचार",
      caution: "सावधानी",
      symbol: "प्रतीक",
      gtin: "ग्लोबल ट्रेड आइटम नंबर (GTIN)",
      batchno: "बैच संख्या",
      manufacturingDate: "विनिर्माण तिथि",
      expiryDate: "समाप्ति तिथि",
      expiryDateValue: "निर्माण तिथि से दो वर्ष",
      marketedBy: "विपणनकर्ता",
      manufacturing_address: "निर्माता:",
      registration_certificate: "रजिस्ट्रेशन नंबर:",
      pictograms: "प्रतीक चित्र",
      toll_free_number: "टोल फ्री नंबर",
      email: "ई-मेल",
      website: "वेबसाइट",
    },
    ml: {
      chemical_composition: "രാസഘടന (w/w)",
      chemical_composition_heading: "രസായനിക ഘടകങ്ങൾ:",
      recommendation: "ശുപാർശ",
      direction_for_use: "ഉപയോഗത്തിനുള്ള നിർദ്ദേശങ്ങൾ",
      storage: "സംഭരണം",
      disposal_of_container: "കണ്ടെയ്നറുകളുടെ നശീകരണം:",
      precautions: "മുൻകരുതലുകൾ",
      systoms_of_poisoning: "വിഷബാധയുടെ ലക്ഷണങ്ങൾ",
      first_aid: "പ്രഥമശുശ്രൂഷ:",
      antidote: "പ്രതികാരക ചികിത്സ:",
      caution: "മുന്നറിയിപ്പ്:",
      symbol: "അടയാളം",
      gtin: "ഗ്ലോബൽ ട്രേഡ് ഐറ്റം നമ്പർ (GTIN)",
      batchno: "ബാച്ച് നമ്പർ",
      manufacturingDate: "നിർമ്മാണ തീയതി",
      expiryDate: "കാലാവധി അവസാനിക്കുന്ന തീയതി",
      expiryDateValue: "നിർമാണ തീയതിയിൽ നിന്ന് രണ്ട് വർഷം",
      marketedBy: "വിപണനം",
      manufacturing_address: "നിർമ്മാണം",
      registration_certificate: "രജി. നം.",
      pictograms: "ചിത്ര ചിഹ്നങ്ങൾ",
      toll_free_number: "ടോൾ ഫ്രീ നം",
      email: "ഇമെയിൽ",
      website: "വെബ്സൈറ്റ്",
    },
    ta: {
      chemical_composition: "வேதியியல் அமைப்பு (w/w)",
      chemical_composition_heading: "வேதியியல் அமைப்பு",
      recommendation: "பரிந்துரை",
      direction_for_use: "பயன்பாட்டு வழிமுறைகள்",
      storage: "சேமிப்பு",
      disposal_of_container: "ஸ்டோரேஜ்",
      precautions: "முன்னெச்சரிக்கைகள்",
      systoms_of_poisoning: "விஷப்பதையின் அறிகுறிகள்",
      first_aid: "முதலுதவி",
      antidote: "எதிர்விஷம்",
      caution: "எச்சரிக்கை",
      symbol: "சின்னம்",
      gtin: "உலகளாவிய வர்த்தக உருப்படி எண் (GTIN)",
      batchno: "தொகுதி எண்",
      manufacturingDate: "உற்பத்தி தேதி",
      expiryDate: "காலாவதி தேதி",
      expiryDateValue: "உற்பத்தி தேதியிலிருந்து இரண்டு ஆண்டுகள்",
      marketedBy: "சந்தைப்படுத்துவோர்",
      manufacturing_address: "தயாரிப்பாளர்கள்",
      registration_certificate: "பதிவு எண்:",
      pictograms: "படச்சின்னங்கள்",
      toll_free_number: "கட்டணமற்ற இலவச எண்",
      email: "மின்-அஞ்சல்",
      website: "வலைத்தளம்",
    },
    te: {
      chemical_composition: "రసాయన కూర్పు (w/w)",
      chemical_composition_heading: "రసాయన కూర్పు",
      recommendation: "సిఫార్సు",
      direction_for_use: "వినియోగ సూచనలు",
      storage: "నిల్వ",
      disposal_of_container: "కంటైనర్ పారవేత",
      precautions: "జాగ్రత్తలు",
      systoms_of_poisoning: "విష లక్షణాలు",
      first_aid: "ప్రథమ చికిత్స",
      antidote: "ప్రతివిషం",
      caution: "హెచ్చరిక",
      symbol: "చిహ్నం",
      gtin: "గ్లోబల్ ట్రేడ్ ఐటమ్ నంబర్ (GTIN)",
      batchno: "బ్యాచ్ నంబర్",
      manufacturingDate: "తయారీ తేదీ",
      expiryDate: "గడువు తేదీ",
      expiryDateValue: "తయారీ తేదీ నుండి రెండు సంవత్సరాలు",
      marketedBy: "మార్కెట్ చేసినవారు",
      manufacturing_address: "తయారీ చిరునామా",
      registration_certificate: "రిజిస్ట్రేషన్ సర్టిఫికేట్ నంబర్",
      pictograms: "చిత్ర చిహ్నాలు",
      toll_free_number: "టోల్ ఫ్రీ నంబర్",
      email: "ఈమెయిల్",
      website: "వెబ్‌సైట్",
    },
    kn: {
      chemical_composition: "ರಾಸಾಯನಿಕ ಸಂಯೋಜನೆ (w/w)",
      chemical_composition_heading: "ರಾಸಾಯನಿಕ ಸಂಯೋಜನೆ",
      recommendation: "ಶಿಫಾರಸು",
      direction_for_use: "ಬಳಕೆ ಸೂಚನೆಗಳು",
      storage: "ಸಂಗ್ರಹಣೆ",
      disposal_of_container: "ಕಂಟೇನರ್ ವಿಲೇವಾರಿ",
      precautions: "ಮುನ್ನೆಚ್ಚರಿಕೆಗಳು",
      systoms_of_poisoning: "ವಿಷ ಲಕ್ಷಣಗಳು",
      first_aid: "ಪ್ರಥಮ ಚಿಕಿತ್ಸೆ",
      antidote: "ಪ್ರತಿವಿಷ",
      caution: "ಎಚ್ಚರಿಕೆ",
      symbol: "ಚಿಹ್ನೆ",
      gtin: "ಗ್ಲೋಬಲ್ ಟ್ರೇಡ್ ಐಟಂ ನಂಬರ್ (GTIN)",
      batchno: "ಬ್ಯಾಚ್ ಸಂಖ್ಯೆ",
      manufacturingDate: "ತಯಾರಿಸಿದ ದಿನಾಂಕ",
      expiryDate: "ಅವಧಿ ಮುಗಿಯುವ ದಿನಾಂಕ",
      expiryDateValue: "ತಯಾರಿಸಿದ ದಿನಾಂಕದಿಂದ ಎರಡು ವರ್ಷಗಳು",
      marketedBy: "ಮಾರಾಟ ಮಾಡಿದವರು",
      manufacturing_address: "ತಯಾರಿಕಾ ವಿಳಾಸ",
      registration_certificate: "ನೋಂದಣಿ ಪ್ರಮಾಣಪತ್ರ ಸಂಖ್ಯೆ",
      pictograms: "ಚಿತ್ರ ಚಿಹ್ನೆಗಳು",
      toll_free_number: "ಟೋಲ್ ಫ್ರೀ ಸಂಖ್ಯೆ",
      email: "ಇಮೇಲ್",
      website: "ವೆಬ್‌ಸೈಟ್",
    },
  };

  const data = content[lang];

  useEffect(() => {
    let isCancelled = false;

    const fetchData = async () => {
      try {
        // Reset previous values
        setManufacturingSite("");
        setRegistrationNo("");

        if (!pathname) return;

        const paths = pathname.split("/");
        const slugWithPrefix = paths[2];

        if (!slugWithPrefix) {
          router.replace("/not-found");
          return;
        }

        const slug = slugWithPrefix.replace(/^liquid-vaporisers-/, "");

        const isValid = /^\d{13}-\d{4}-[A-Za-z0-9]+$/.test(slug);

        if (!isValid) {
          router.replace("/not-found");
          return;
        }

        const [gtin, manufacturingDate, batch] = slug.split("-");

        setGtin(gtin);
        setDate(manufacturingDate);
        setBatch(batch);

        const response = await liquidVaporiserMultiLanguagePages({
          search: slug,
          locale: lang || "en",
        });

        if (isCancelled) return;

        if (!response?.status) {
          router.replace("/not-found");
          return;
        }

        const data = response.data;

        setLiquidVapouriserData(data);

        const productionDetails = data?.productionDetails ?? [];

        if (productionDetails.length === 0) {
          router.replace("/not-found");
          return;
        }

        // Find all matching records
        const matches = productionDetails.filter(
          (item: ProductManufacturingDetail) => {
            return (
              String(item.gtin).trim() === gtin.trim() &&
              item.batchNumber?.trim().toUpperCase() ===
              batch.trim().toUpperCase() &&
              String(item.date).padStart(4, "0") === manufacturingDate
            );
          },
        );

        if (matches.length === 0) {
          router.replace("/not-found");
          return;
        }

        // Prefer the record that has an address
        const found = matches.find((item: any) => item.address) ?? matches[0];

        setManufacturingSite(found.address?.manufacturingAddress ?? "");
        setRegistrationNo(
          found.address?.registrationCertificateNoDetails ?? "",
        );

        console.log("Matched Record:", found);
      } catch (error) {
        console.error("Error fetching liquid vaporiser data:", error);

        if (!isCancelled) {
          router.replace("/not-found");
        }
      }
    };

    fetchData();

    return () => {
      isCancelled = true;
    };
  }, [pathname, lang, router]);

  return (
    <div className="py-[60px] pr-[50px] pl-[160px] max-md:px-5 max-md:pb-5">
      {/* Language Tabs */}
      <div className="flex flex-wrap gap-3 mb-6">
        <button
          onClick={() => setLang("en")}
          className={`px-5 max-sm:px-2 py-2 rounded-md font-semibold cursor-pointer transition duration-300 uppercase flex flex-col w-[140px] max-sm:w-[calc(33.33%_-_8px)] text-[12px] max-sm:text-[10px] justify-center ${lang === "en"
            ? "bg-[#ee1c25] text-white"
            : "bg-gray-200 text-gray-700"
            }`}
        >
          <span className="text-[14px] max-sm:text-[12px]">English</span>
        </button>

        <button
          onClick={() => setLang("hi")}
          className={`px-5 max-sm:px-2 py-2 rounded-md font-semibold cursor-pointer transition duration-300 uppercase flex flex-col w-[140px] max-sm:w-[calc(33.33%_-_8px)] text-[12px] max-sm:text-[10px] justify-center ${lang === "hi"
            ? "bg-[#ee1c25] text-white"
            : "bg-gray-200 text-gray-700"
            }`}
        >
          हिंदी
          <span className="text-[14px] max-sm:text-[12px]">(Hindi)</span>
        </button>

        <button
          onClick={() => setLang("ml")}
          className={`px-5 max-sm:px-2 py-2 rounded-md font-semibold cursor-pointer transition duration-300 uppercase flex flex-col w-[140px] max-sm:w-[calc(33.33%_-_8px)] text-[12px] max-sm:text-[10px] justify-center ${lang === "ml"
            ? "bg-[#ee1c25] text-white"
            : "bg-gray-200 text-gray-700"
            }`}
        >
          മലയാളം
          <span className="text-[14px] max-sm:text-[12px]">(Malayalam)</span>
        </button>
        <button
          onClick={() => setLang("ta")}
          className={`px-5 max-sm:px-2 py-2 rounded-md font-semibold cursor-pointer transition duration-300 uppercase flex flex-col w-[140px] max-sm:w-[calc(33.33%_-_8px)] text-[12px] max-sm:text-[10px] justify-center ${lang === "ta"
            ? "bg-[#ee1c25] text-white"
            : "bg-gray-200 text-gray-700"
            }`}
        >
          தமிழ்
          <span className="text-[14px] max-sm:text-[12px]">(TAMIL)</span>
        </button>
        <button
          onClick={() => setLang("te")}
          className={`px-5 max-sm:px-2 py-2 rounded-md font-semibold cursor-pointer transition duration-300 uppercase flex flex-col w-[140px] max-sm:w-[calc(33.33%_-_8px)] text-[12px] max-sm:text-[10px] justify-center ${lang === "te"
            ? "bg-[#ee1c25] text-white"
            : "bg-gray-200 text-gray-700"
            }`}
        >
          తెలుగు
          <span className="text-[14px] max-sm:text-[12px]">(TELGU)</span>
        </button>
        <button
          onClick={() => setLang("kn")}
          className={`px-5 max-sm:px-2 py-2 rounded-md font-semibold cursor-pointer transition duration-300 uppercase flex flex-col w-[140px] max-sm:w-[calc(33.33%_-_8px)] text-[12px] max-sm:text-[10px] justify-center ${lang === "kn"
            ? "bg-[#ee1c25] text-white"
            : "bg-gray-200 text-gray-700"
            }`}
        >
          ಕನ್ನಡ
          <span className="text-[14px] max-sm:text-[12px]">(KANNADA)</span>
        </button>
      </div>

      <div className="flex gap-10 max-lg:flex-wrap">
        {/* Left Section */}
        <div className="w-[55%] max-lg:w-full">
          <h1 className="text-4xl font-extrabold mb-4 max-md:text-[26px]">
            {liquidVapouriserdata?.Headings?.heading}
          </h1>

          <h2 className="font-bold text-lg mb-6">
            {liquidVapouriserdata?.Headings?.subHeading}
          </h2>

          <div className="w-full overflow-x-auto mt-2 mb-8">
            <h3 className="text-[#474747] text-base font-bold leading-[128%] mb-2.5">
              {data?.chemical_composition}
            </h3>
            <table className="w-full border-collapse text-left border border-[#cccccc] text-sm md:text-base">
              <thead>
                <tr className="bg-[#e5e5e5]">
                  <th className="text-sm px-4 py-3 w-3/5 text-[#474747] border-r border-b border-[#cccccc]">
                    {data?.chemical_composition_heading}
                  </th>
                  <th className="text-sm px-4 py-3 w-2/5 text-[#474747] border-b border-[#cccccc]">
                    w/w
                  </th>
                </tr>
              </thead>
              <tbody>
                {liquidVapouriserdata?.chemicalComposition.map(
                  (
                    item: {
                      leftContent: string;
                      rightContent: string;
                      id: string;
                    },
                    index: number,
                  ) => (
                    <tr key={index} className="bg-white">
                      <td
                        className={
                          liquidVapouriserdata?.chemicalComposition.length -
                            1 ==
                            index
                            ? "text-sm px-4 py-3 w-3/5 font-bold text-[#474747] border-r border-b border-[#cccccc]"
                            : "text-sm px-4 py-3 w-3/5 text-[#474747] border-r border-b border-[#cccccc]"
                        }
                      >
                        {item?.leftContent}
                      </td>
                      <td
                        className={
                          liquidVapouriserdata?.chemicalComposition.length -
                            1 ==
                            index
                            ? "text-sm px-4 py-3 w-2/5 font-bold text-[#474747] border-b border-[#cccccc]"
                            : "text-sm px-4 py-3 w-2/5 text-[#474747] border-b border-[#cccccc]"
                        }
                      >
                        {item?.rightContent}
                      </td>
                    </tr>
                  ),
                )}
              </tbody>
            </table>
          </div>
          <div className="flex flex-col mb-8">
            <h3 className="text-[#474747] text-base font-bold leading-[128%] mb-2">
              {data?.recommendation}:
            </h3>
            <p className="text-[#474747] text-sm font-normal leading-[168%]">
              {liquidVapouriserdata?.recommendataion}
            </p>
          </div>
          <div className="flex flex-col mb-8">
            <h3 className="text-[#474747] text-base font-bold leading-[128%] mb-2">
              {data?.direction_for_use}:
            </h3>
            <p className="text-[#474747] text-sm font-normal leading-[168%]">
              {liquidVapouriserdata?.directionsToUse}
            </p>
          </div>
          <div className="flex flex-col mb-8">
            <h3 className="text-[#474747] text-base font-bold leading-[128%] mb-2">
              {data?.storage}:
            </h3>
            <p className="text-[#474747] text-sm font-normal leading-[168%]">
              {liquidVapouriserdata?.storage}
            </p>
          </div>
          <div className="flex flex-col mb-8">
            <h3 className="text-[#474747] text-base font-bold leading-[168%] mb-2">
              {data?.disposal_of_container}:
            </h3>
            <ol className="list-decimal ml-4">
              {liquidVapouriserdata?.disposalOfContainers.map(
                (item: { disposalPoints: string }, index: number) => (
                  <li
                    key={index}
                    className="text-[#474747] text-sm font-normal leading-[168%] mb-1"
                  >
                    {item?.disposalPoints}
                  </li>
                ),
              )}
            </ol>
          </div>

          <div className="flex flex-col mb-8">
            <h3 className="text-[#474747] text-base font-bold leading-[168%] mb-2">
              {data?.precautions}:
            </h3>
            <ol className="list-decimal ml-4">
              {liquidVapouriserdata?.precautions.map(
                (item: { precautionsPoints: string }, index: number) => (
                  <li
                    key={index}
                    className="text-[#474747] text-sm font-normal leading-[168%] mb-1"
                  >
                    {item?.precautionsPoints}
                  </li>
                ),
              )}
            </ol>
          </div>

          <div className="flex flex-col mb-8">
            <h3 className="text-[#474747] text-base font-bold leading-[128%] mb-2">
              {data?.systoms_of_poisoning}:
            </h3>
            <p className="text-[#474747] text-sm font-normal leading-[168%]">
              {liquidVapouriserdata?.symptomsOfPoisoning}
            </p>
          </div>
          <div className="flex flex-col mb-8">
            <h3 className="text-[#474747] text-base font-bold leading-[168%] mb-2">
              {data?.first_aid}:
            </h3>
            <ol className="list-decimal ml-4">
              {liquidVapouriserdata?.FirstAidPoints.map(
                (item: { points: string }, index: number) => (
                  <li
                    key={index}
                    className="text-[#474747] text-sm font-normal leading-[168%] mb-1"
                  >
                    {item?.points}
                  </li>
                ),
              )}
            </ol>
          </div>
          <div className="flex flex-col mb-8">
            <h3 className="text-[#474747] text-base font-bold leading-[128%] mb-2">
              {data?.antidote}:
            </h3>
            <p className="text-[#474747] text-sm font-normal leading-[168%]">
              {liquidVapouriserdata?.antidoteDetails}
            </p>
          </div>
          <div className="flex flex-col mb-8">
            <h3 className="text-[#474747] text-base font-bold leading-[128%] mb-2">
              {data?.caution}:
            </h3>
            <p className="text-[#474747] text-sm font-normal leading-[168%]">
              {liquidVapouriserdata?.caution}
            </p>
          </div>
          <div className="flex flex-col mb-8">
            <h3 className="text-[#474747] text-base font-bold leading-[128%] mb-2">
              {data?.symbol}:
            </h3>
            <Image
              src="/images/leaflet-danger-img.png"
              alt=""
              width={113}
              height={113}
              quality={100}
              priority
            />
          </div>
        </div>

        {/* Right Section */}
        <div className="w-[45%] h-auto max-lg:w-full">
          <div className="bg-[#f6f6f6] p-6 rounded-lg w-full">
            <div className="flex flex-col mb-8">
              <h6 className="text-[#474747] text-sm font-bold leading-[128%] mb-1">
                {data?.gtin}: {gtin}
              </h6>
              <h6 className="text-[#474747] text-sm font-bold leading-[128%] mb-1">
                {data?.batchno}: {batch}
              </h6>
              <h6 className="text-[#474747] text-sm font-bold leading-[128%] mb-1">
                {data?.manufacturingDate}:{" "}
                {`${date.slice(0, 2)}/${date.slice(2)}`}
              </h6>
              <h6 className="text-[#474747] text-sm font-bold leading-[128%] mb-1">
                {data?.expiryDate}: Two years from Date of Manufacturing
              </h6>
            </div>

            <div className="flex flex-col mb-8">
              <h3 className="text-[#474747] text-sm font-bold leading-[128%] mb-2.5">
                {data?.marketedBy}:
              </h3>
              <p className="text-[#474747] text-sm font-normal leading-[168%] mb-1.5">
                {liquidVapouriserdata?.marketedBy}
              </p>
            </div>

            <div className="w-full overflow-x-auto mt-2 mb-8">
              <table className="w-full border-collapse text-left border border-[#cccccc] text-sm md:text-base">
                <thead>
                  <tr className="bg-[#e5e5e5]">
                    <th className="text-sm px-4 py-3 w-1/2 text-[#474747] border-r border-b border-[#cccccc]">
                      {data?.manufacturing_address}
                    </th>
                    <th className="text-sm px-4 py-3 w-1/2 text-[#474747] flex-1 border-b border-[#cccccc]">
                      {data?.registration_certificate}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="bg-white">
                    <td className="text-sm px-4 py-3 w-1/2 text-[#474747] border-r border-b border-[#cccccc]">
                      {manufacturingSite}
                    </td>
                    <td className="text-sm px-4 py-3 w-1/2 text-[#474747] flex-1">
                      {registrationNo}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            {liquidVapouriserdata?.pictogramImage?.url && (
              <div className="flex flex-col mb-8">
                <h4 className="text-[#474747] text-sm font-bold leading-[128%] mb-2.5">
                  {data?.pictograms}:
                </h4>
                <Image
                  src={liquidVapouriserdata?.pictogramImage?.url}
                  alt={liquidVapouriserdata?.pictogramImage?.alt}
                  width={0}
                  height={0}
                  sizes="100vw"
                  quality={100}
                  style={{ width: "100%", height: "auto" }}
                  priority
                />
              </div>
            )}
            <div className="flex flex-col">
              <p className="text-[#474747] text-sm font-normal leading-[128%] mb-2.5 flex gap-1">
                <span className="font-bold">{data?.toll_free_number}:</span>
                <Link
                  href={`tel:${liquidVapouriserdata?.basicDetails?.tollFreeNumber || "18002003445"}`}
                  target="_blank"
                >
                  {liquidVapouriserdata?.basicDetails?.tollFreeNumber}
                </Link>
              </p>
              <p className="text-[#474747] text-sm font-normal leading-[128%] mb-2.5 flex gap-1">
                <span className="font-bold">{data?.email}:</span>
                <Link
                  href={`mailto:${liquidVapouriserdata?.basicDetails?.email || "#"}`}
                  target="_blank"
                >
                  {liquidVapouriserdata?.basicDetails?.email}
                </Link>
              </p>
              <p className="text-[#474747] text-sm font-normal leading-[128%] mb-2.5 flex gap-1">
                <span className="font-bold">{data?.website}: </span>
                <Link
                  href={liquidVapouriserdata?.basicDetails?.url || "#"}
                  target="_blank"
                >
                  {liquidVapouriserdata?.basicDetails?.url}
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-md:pb-4 max-md:flex-row max-md:justify-between max-md:bg-[#ee1c25] max-md:mx-auto max-md:p-4 max-md:mb-0 max-md:rounded-2xl hidden max-md:flex mt-4">
        {socialLinks.map((item, i) => (
          <Link
            key={i}
            href={item.href}
            target="_blank"
            className="w-9 h-9 border border-white rounded-full flex items-center justify-center"
          >
            <Image
              src={item.icon}
              alt={item.name}
              width={20}
              height={20}
              className="object-contain"
            />
          </Link>
        ))}
      </div>
    </div>
  );
}
