import ErrorBoundary from "../common/ErrorBoundary";
import BlogCategory from "./BlogCategory";
import BlogCategorySection from "./BlogCategorySection";
import BlogSlider from "./BlogSlider";

export default function Blog({ sliderData }: any) {
  return (
    <section className="w-full bg-white max-w-[1630px] mx-auto px-5 max-2xl:px-5 max-md:px-2.5">
      <div >
        <ErrorBoundary>
          <BlogSlider data={sliderData} />
        </ErrorBoundary>
      </div>
       <div >
        <ErrorBoundary>
          <BlogCategory />
        </ErrorBoundary>
      </div> 
    </section>
  );
}
