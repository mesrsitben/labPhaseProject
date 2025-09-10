"use client";
import React, { useEffect, useRef, useState } from "react";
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
        return (
          <SelectCourseStep
            submitIncrementStep={nextStep}
            decrementStep={prevStep}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="mt-40  bg-[#306843]/30 grid grid-cols-1 justify-items-center w-full h-full   ">
      <div className="my-7 flex flex-col justify-center items-center  ">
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

        <label className=" mt-10 text-3xl font-bold text-[#306843]">
          Formulaire d'Inscription
        </label>
      </div>
      <div className=" w-3/5 border-black mb-10  bg-gray-100 flex flex-col items-center p-8 shadow-2xl rounded-2xl shadow-[#306843]/50">
        <div className="w-full mx-auto p-6">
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
          <div className=" flex w-full">{renderStep()}</div>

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

      <section className="py-16 px-4   w-3/5 font-semibold">
        <div className="container mx-auto    ">
          <h2 className="  text-center  text-[#306843] text-4xl font-bold mb-12">
            Conditions d'Admission
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-15">
            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-primary">
                Exigences Générales
              </h3>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <span>
                    Diplôme de fin d'études secondaires (Baccalauréat ou
                    équivalent)
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <span>
                    Relevés de notes officiels traduits en français ou arabe
                  </span>
                </li>

                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <span>Certificat de niveau de langue française ou arabe</span>
                </li>
              </ul>
            </div>

            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-primary">
                Documents Complémentaires
              </h3>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <span>Lettre de motivation détaillée</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <span>Curriculum Vitae académique et professionnel</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <span>Lettres de recommandation (optionnel)</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <span>
                    Portfolio ou travaux académiques (selon le domaine)
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Page;
