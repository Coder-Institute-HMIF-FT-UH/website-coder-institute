import Image from 'next/image';

import { prestasiTerbaruKami } from '@/data/prestasi/prestasiData';

export const PrestasiTerbaru = () => {
  return (
    <section className="mt-6 w-full md:mt-10 lg:mt-12">
      <h2 className="text-2xl font-semibold md:text-3xl">
        Prestasi Terbaru Kami
      </h2>

      <div className="mt-6 rounded-[24px] border border-[#FFC343] bg-[#FFF7ED] p-5 md:p-8 lg:p-10">
        <div className="flex flex-col gap-8 md:grid md:grid-cols-2 md:items-center md:gap-8 lg:gap-10">
          {/* Gambar kiri */}
          <div className="relative mx-auto w-full overflow-hidden rounded-[16px] bg-[#FFF2D6] md:mx-0 md:rounded-[20px]">
            <div className="relative aspect-[5/3] w-full sm:aspect-[16/9] md:aspect-[4/3] lg:aspect-[5/3]">
              <Image
                src={prestasiTerbaruKami.image}
                alt={prestasiTerbaruKami.title}
                fill
                className="object-contain"
                sizes="(max-width: 800px) 100vw, (max-width: 1200px) 50vw, 400px"
                priority
              />
            </div>
          </div>

          {/* Konten kanan */}
          <div className="flex flex-1 flex-col justify-between">
            <div className="space-y-2">
              <h3 className="text-xl font-semibold md:text-2xl">
                {prestasiTerbaruKami.title}
              </h3>
              <p className="text-sm font-medium">
                {prestasiTerbaruKami.creators}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#2E2E2E] md:text-base">
                {prestasiTerbaruKami.description}
              </p>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-[10px] bg-[#FEBD32] px-4 py-2 text-sm text-[#2E2E2E] transition hover:brightness-95"
              >
                Detail
                <Image
                  src="/icons/arrowLineRight.svg"
                  alt=""
                  width={14}
                  height={14}
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
