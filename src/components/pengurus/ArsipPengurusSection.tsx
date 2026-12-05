'use client';

import clsx from 'clsx';
import { useState } from 'react';

import { arsipPengurus2025 } from '@/data/profil/arsipPengurus2025';

export const ArsipPengurusSection = () => {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <section
      id="arsip-pengurus-2025"
      className="mt-24 border-t-[1.4px] border-[#FFCB5C] pt-14"
    >
      <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
        <div>
          <span className="inline-block rounded-full bg-[#FFF7ED] px-4 py-1 text-xs font-semibold text-[#B46900] ring-1 ring-[#FFC343]">
            Arsip Kepengurusan
          </span>
          <h2 className="mt-2 text-xl font-semibold text-[#1A1A1A] sm:text-2xl">
            Pengurus Coder Institute HMIF FT-UH 2025
          </h2>
          <p className="mt-1 text-sm text-[#4B5563]">
            Daftar nama pengurus periode sebelumnya sebagai bentuk apresiasi
            atas dedikasi dan kontribusinya.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen(prev => !prev)}
          aria-expanded={isOpen}
          className="inline-flex cursor-pointer items-center gap-2 rounded-[20px] border border-[#FFC343] bg-[#FFF9F1] px-5 py-2.5 text-sm font-medium text-[#2E2E2E] transition hover:bg-[#FFC343]"
        >
          <span>{isOpen ? 'Sembunyikan Daftar' : 'Tampilkan Daftar'}</span>
          <svg
            className={clsx(
              'h-4 w-4 transition-transform duration-200',
              isOpen ? 'rotate-180' : 'rotate-0'
            )}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </button>
      </div>

      {isOpen && (
        <div className="mt-10 flex flex-col gap-12">
          {arsipPengurus2025.map(divisi => (
            <div key={divisi.id} className="w-full">
              <h3 className="mb-4 text-left text-lg font-semibold text-[#1A1A1A] sm:text-xl">
                {divisi.title}
              </h3>

              <div className="xsm:grid-cols-2 smd:grid-cols-3 grid grid-cols-1 gap-3 sm:gap-4 lg:grid-cols-4">
                {divisi.members.map((member, index) => {
                  const isLeader =
                    member.jabatan.toLowerCase() === 'ketua' ||
                    member.jabatan.toLowerCase().startsWith('koordinator');

                  return (
                    <div
                      key={`${divisi.id}-${member.nama}-${index}`}
                      className={clsx(
                        'flex flex-col justify-center gap-1 rounded-xl px-4 py-3 text-left transition-shadow duration-200 hover:shadow-sm',
                        isLeader
                          ? 'bg-[linear-gradient(159deg,#FFAE21_1.6%,#FFC343_30.54%,#FFDB8C_49.83%,#FFAE21_98.07%)]'
                          : 'border-[1.25px] border-[#FFC343] bg-[#FFF9F1]'
                      )}
                    >
                      <p className="text-sm leading-tight font-semibold text-[#1A1A1A] sm:text-base">
                        {member.nama}
                      </p>
                      <p className="text-xs leading-tight text-[#333] sm:text-sm">
                        {member.jabatan}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};
