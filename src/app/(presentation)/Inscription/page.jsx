"use client";
import React, { useEffect, useState } from "react";
import { FaGraduationCap } from "react-icons/fa";
import axios from "axios";
import { GrFormPreviousLink } from "react-icons/gr";
import { GrFormNextLink } from "react-icons/gr";
import Inscriptionstepper from "@/app/Inscriptionstepper/page";
import PersonalInfos from "./PersonalInfos";
import AcademicInfos from "./AcademicInfos";
import SelectCourseStep from "./SelectCourseStep";

function Page() {
  const [step, setStep] = useState(1);
  const totalSteps = 3;
  const progress = Math.round((step / totalSteps) * 100);

  // Go to next step
  const nextStep = () => {
    if (step < 3) setStep(step + 1);
  };

  // Go to previous step
  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return <PersonalInfos submitIncrementStep={nextStep} step={step} />;
      case 2:
        return (
          <AcademicInfos
            submitIncrementStep={nextStep}
            decrementStep={prevStep}
          />
        );
      case 3:
        return <SelectCourseStep />;
      default:
        return null;
    }
  };

  return (
    <div className="mt-40  bg-[#306843]/30 grid grid-cols-1 justify-items-center w-full h-full   ">
      <div className="my-10 flex flex-col justify-center items-center  ">
        <FaGraduationCap className="w-15 h-15 text-[#306843] " />
        <h6 className="text-[#306843] text-4xl font-bold mb-5">
          Inscription aux Études en Algérie
        </h6>
        <p className="text-lg text-[#6d787f]">
          Commencez votre parcours académique en Algérie
        </p>
        <p className="text-lg text-gray-800">
          Le dossier de candidature électronique est obligatoire pour se porter
          candidat auprès des établissements supérieurs
        </p>
        <p className="text-lg text-gray-800">
          nous vous conseillons de procéder à sa constitution en renseignant les
          formulaires suivants
        </p>
      </div>
      <div className=" w-3/5 mb-10  bg-[#fafbfb] flex flex-col items-center p-8 shadow-2xl rounded-2xl shadow-[#306843]/50">
        <label className="m-5 text-2xl font-bold text-[#306843]">
          Formulaire d'Inscription
        </label>
        <div className=" mx-auto p-6">
          {/* Progress Bar */}
          <div className="w-full bg-gray-200 rounded-full h-2 mb-6">
            <div
              className="bg-[#ef5924] h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          {/* Step indicators */}
          <div className="flex justify-between mb-6 w-full">
            {[1, 2, 3].map((s) => (
              <div
                key={s}
                className={`w-8 h-8 flex items-center justify-center rounded-full border 
              ${
                step >= s
                  ? "bg-[#ef5924] text-white"
                  : "bg-gray-200 text-gray-600"
              }`}
              >
                {s}
              </div>
            ))}
          </div>

          {/* Current Step Content */}
          <div className="border w-full"> {renderStep()}</div>

          {/* Navigation buttons */}

          {/* <div className="w-full flex justify-between mt-20">
            <button
              onClick={prevStep}
              disabled={step === 1}
              className="  flex justify-center items-center gap-2 px-4 py-2 rounded-lg bg-[#306843] hover:bg-[#306843]/50 text-white transition disabled:opacity-50"
            >
              <GrFormPreviousLink />
              Précédent
            </button>
            {step < 3 && (
              <button
                type="submit"
                onClick={nextStep}
                className="  flex justify-center items-center gap-2 px-4 py-2 rounded-lg bg-[#306843] hover:bg-[#306843]/50 text-white transition disabled:opacity-50"
              >
                Suivant
                <GrFormNextLink />
              </button>
            )}
          </div> */}
        </div>
      </div>
    </div>
  );
}

export default Page;
