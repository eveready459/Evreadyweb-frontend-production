'use client';
import { motion } from 'framer-motion';

export default function SustainableFuture({ data }: any) {
  return (
    <section className="bg-black text-white py-20 px-6 text-center">
      {/* Heading */}
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        viewport={{ once: true }}
        className="font-extrabold leading-[100%] tracking-[-3%] italic uppercase"
      >
        <span className="text-[#EE1C25] font-light leading-[100%] tracking-[-3%] text-[50px] max-2xl:text-[45px] max-md:text-[42px] max-sm:text-[35px]">{data?.heading}</span>{' '}
        {/* <br /> */}
        {/* <span className="text-white">SUSTAINABLE FUTURE</span> */}
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        viewport={{ once: true }}
        className="mt-6 max-w-5xl mx-auto text-[#DFDFDF] text-[16px] font-normal leading-[168%] tracking-[-2%]"
      >
        {data?.description}
      </motion.p>

      <div className="max-w-4xl w-full mx-auto grid grid-cols-4 max-md:grid-cols-2  max-sm:grid-cols-1 max-md:max-w-[400px] gap-8  max-md:gap-9 mt-12 text-left">
        {
          data?.points.map((item: any, id: number) => (
            <div key={id} className='text-left max-md:text-center' >
              <h3 className="text-[30px] text-[#EE1C25] font-bold leading-[77%] tracking-[-3%] italic uppercase mb-3">{item?.heading}</h3>
              <p className="text-[16px] text-[#FFF] font-normal leading-[100%] tracking-[-3%] italic">{item?.description}</p>
            </div>

          ))
        }
      </div>

      {/* Button */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        viewport={{ once: true }}
        className="mt-10 flex gap-5 flex-wrap justify-center"
      >
        {
          data?.documents.map((item: { button: string, document: { url: string, alt: string } }, id: number) => (
            <button
              key={id}
              onClick={() => {
                const fileUrl = item?.document?.url;
                if (fileUrl) {
                  window.open(fileUrl, '_blank');
                } else {
                  console.warn('No file URL found');
                }
              }}
              className="btn_red !py-4 !px-10">
              {item?.button}
            </button>
          ))
        }
      </motion.div>
    </section>
  );
}
