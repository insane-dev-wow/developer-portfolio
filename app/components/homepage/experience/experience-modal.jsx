// @flow strict
"use client"

import { useEffect } from "react";
import { BsPersonWorkspace, BsX } from "react-icons/bs";
import { FaLocationDot } from "react-icons/fa6";
import { GrStatusGood } from "react-icons/gr";

function ExperienceModal({ experience, onClose }) {
  useEffect(() => {
    if (!experience) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [experience, onClose]);

  if (!experience) return null;

  return (
    <div
      className="fixed inset-0 z-[100] overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={`${experience.company} experience details`}
    >
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="flex min-h-full items-center justify-center p-4">
        <div className="relative w-full max-w-2xl my-4 rounded-2xl border border-[#2a2e5a] bg-[#101123] text-gray-200 shadow-2xl">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-[#1a1443] text-white transition-all duration-300 hover:scale-110 hover:text-[#16f2b3]"
          aria-label="Close"
        >
          <BsX size={22} />
        </button>

        <div className="p-6 sm:p-8">
          <div className="flex items-center gap-x-4 mb-4">
            <div className="text-violet-500 shrink-0">
              <BsPersonWorkspace size={36} />
            </div>
            <div>
              <h3 className="text-lg sm:text-2xl font-medium uppercase">
                {experience.title}
              </h3>
              <p className="text-base font-bold text-[#16f2b3]">
                {experience.company}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mb-6 text-sm text-gray-300">
            <span>{experience.duration}</span>
            <span className="flex items-center gap-2">
              <FaLocationDot className="text-[#16f2b3]" />
              {experience.location}
            </span>
          </div>

          {experience.summary && (
            <p className="mb-6 text-sm leading-relaxed text-gray-300">
              {experience.summary}
            </p>
          )}

          <div className="border-t border-[#2a2e5a] pt-5">
            <p className="text-sm font-semibold uppercase tracking-wide text-violet-500 mb-4">
              Key Responsibilities
            </p>
            <ul className="flex flex-col gap-3">
              {experience.achievements.map((achievement, index) => (
                <li key={index} className="flex items-start gap-3 text-sm leading-relaxed">
                  <GrStatusGood className="mt-0.5 shrink-0 text-[#16f2b3]" size={16} />
                  <span>{achievement}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  </div>
  );
}

export default ExperienceModal;
