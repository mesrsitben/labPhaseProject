"use client";
import React, { useEffect, useState } from "react";

import { GrFormPreviousLink } from "react-icons/gr";
import { GrFormNextLink } from "react-icons/gr";

function AcademicInfos({ submitIncrementStep, decrementStep }) {
  const nextsubmit = (e) => {
    e.preventDefault();
    submitIncrementStep();
  };

  const decrementStepbutton = () => {
    decrementStep();
  };

  return (
    <form
      onSubmit={nextsubmit}
      className="w-full border flex flex-1 flex-col items-start justify-center"
    >
      <h6 className="  text-[#306843] text-2xl font-medium my-3 mt-5">
        Profil Académique
      </h6>

      <label className="py-1   text-md text-gray-800 font-medium mb-10">
        Renseignez votre parcours académique complet et joignez vos diplômes
      </label>
      <div>
        <label className="py-1 text-sm text-gray-800 font-medium">
          Dernier diplome obtenu
        </label>
        <select
          required
          className="w-full mb-4 px-4 h-10 border border-gray-300 bg-white text-gray-800 text-sm rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-[#3d975d] transition-all duration-200"
        >
          <option value="" disabled selected>
            -- Choisir un niveau --
          </option>
          <option value="baccalaureat">Baccalauréat</option>
          <option value="licence">Licence</option>
          <option value="master">Master</option>
          <option value="doctorat">Doctorat</option>
          <option value="autre">autre</option>
        </select>
      </div>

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

export default AcademicInfos;
