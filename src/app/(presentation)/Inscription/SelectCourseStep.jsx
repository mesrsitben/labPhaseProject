"use client";
import React, { useEffect, useState } from "react";
import { FaGraduationCap } from "react-icons/fa";
import axios from "axios";
import { GrFormPreviousLink } from "react-icons/gr";
import { GrFormNextLink } from "react-icons/gr";
import Inscriptionstepper from "@/app/Inscriptionstepper/page";

function SelectCourseStep({ submitIncrementStep, decrementStep }) {
  const nextsubmit = (e) => {
    e.preventDefault();
    submitIncrementStep();
  };
  const decrementStepbutton = () => {
    decrementStep();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  return (
    <form>
      <div className="grid grid-cols-2 gap-5  w-full place-content-center"></div>

      <div className="w-full flex justify-between mt-20">
        <button
          type="button"
          onClick={decrementStepbutton}
          className="  flex justify-center items-center gap-2 px-4 py-2 rounded-lg bg-[#306843] hover:bg-[#306843]/50 text-white transition disabled:opacity-50"
        >
          <GrFormPreviousLink />
          Précédent
        </button>

        <button className="  flex justify-center items-center gap-2 px-4 py-2 rounded-lg bg-[#306843] hover:bg-[#306843]/50 text-white transition disabled:opacity-50">
          Suivant
          <GrFormNextLink />
        </button>
      </div>
    </form>
  );
}

export default SelectCourseStep;
