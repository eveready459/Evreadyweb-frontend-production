import { getDummyTalentPage } from "@/lib/api/api.service";

export default async function page() {
	const { data: item } = await getDummyTalentPage();

	return (
		<div>
			<h1 className="text-[#C2C2C2] text-[50px] max-2xl:text-[46px] max-xl:text-[42px] max-lg:text-[34px] italic leading-none font-normal uppercase mb-3">{item.docs[0]?.title}</h1>
			<p>{item.docs[0]?.description}</p>
		</div>
	);
}
