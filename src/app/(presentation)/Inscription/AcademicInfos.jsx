"use client";
import React, { useEffect, useRef, useState } from "react";

import { GrFormPreviousLink, GrFormNextLink } from "react-icons/gr";
import { FaGraduationCap } from "react-icons/fa";
import { LuUpload } from "react-icons/lu";
import { IoMdAdd } from "react-icons/io";
import { IoDocumentTextOutline } from "react-icons/io5";

import { registerStore } from "@/store/registerStore";
import { formationStore } from "@/store/formationAcad";

function AcademicInfos({ submitIncrementStep, decrementStep }) {
  const lastFormationRef = useRef(null);
  const topRef = useRef(null);

  // register store (step2 data)
  const { step2Data, setFieldStep2 } = registerStore();

  // formation store
  const { formations, addFormation, removeFormation, setFieldFormation } =
    formationStore();

  const showFirst = formations.length === 0;

  const handleAddFormation = () => {
    addFormation();
  };

  const closeFormation = (index) => {
    removeFormation(index);
    if (formations.length === 1) {
      // last one removed
      setTimeout(() => {
        topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    }
  };

  const nextsubmit = (e) => {
    e.preventDefault();
    submitIncrementStep();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const decrementStepbutton = () => {
    decrementStep();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // scroll to last formation added
  useEffect(() => {
    if (lastFormationRef.current) {
      lastFormationRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [formations]);

  return (
    <form onSubmit={nextsubmit} className="w-full flex-1">
      {/* HEADER */}
      <div className="flex flex-col items-center justify-center">
        <h6 className="text-[#306843] text-4xl font-medium my-5 mt-10">
          Parcours Académique
        </h6>
        <label className="py-1 text-xl text-gray-600 mb-10">
          Renseignez votre parcours académique complet et joignez vos diplômes
        </label>
      </div>

      {/* FORM CONTENT */}
      <div ref={topRef} className="flex flex-col items-start justify-center">
        {/* DIPLOME ACTUEL */}
        <label className="my-3 text-xl text-[#306843] font-bold">
          Niveau Actuel
        </label>
        <label className="my-3 text-base text-gray-800 font-medium">
          Dernier diplome obtenu
        </label>
        <div className="relative w-full">
          <select
            required
            value={step2Data.diplomeactuel}
            onChange={(e) => setFieldStep2("diplomeactuel", e.target.value)}
            className="w-full appearance-none border border-gray-300 rounded-md bg-white px-4 h-10 text-gray-800 text-base 
              focus:outline-none focus:ring-2 focus:ring-[#3d975d] transition-all duration-200
              hover:border-[#3d975d]"
          >
            <option value="">choisir le type diplome</option>
            <option value="baccalaureat">Baccalauréat</option>
            <option value="licence">Licence</option>
            <option value="master">Master</option>
            <option value="doctorat">Doctorat</option>
            <option value="autre">Autre</option>
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-gray-500 group-hover:text-[#3d975d]">
            ▼
          </div>
        </div>

        {/* ADD FORMATION BUTTON */}
        <div className="mt-8 flex justify-between items-center w-full">
          <label className="text-xl text-[#306843] font-bold">
            Parcours Académique
          </label>
          <button
            onClick={handleAddFormation}
            type="button"
            className="flex justify-center items-center gap-2 px-6 py-3 border rounded-lg bg-white hover:bg-[#ef5924]/60 hover:text-white text-gray-800 transition disabled:opacity-50"
          >
            <IoMdAdd />
            Ajouter une formation
          </button>
        </div>

        {/* NO FORMATION */}
        {showFirst ? (
          <div className="flex flex-col w-full items-center justify-center mt-10 rounded-lg text-center">
            <FaGraduationCap className="w-15 h-15 text-[#306843]/40" />
            <p className="text-gray-400 text-lg">
              Aucune formation ajoutée. Cliquez sur "Ajouter une formation" pour
              commencer!
            </p>
          </div>
        ) : (
          /* FORMATIONS LIST */
          formations.map((formation, index) => (
            <div
              key={index}
              ref={index === formations.length - 1 ? lastFormationRef : null}
              className="w-full scroll-mt-40 flex flex-col mt-10 p-5 bg-white border border-gray-300 rounded-lg text-center"
            >
              {/* REMOVE BUTTON */}
              <button
                type="button"
                onClick={() => closeFormation(index)}
                className="self-end font-semibold flex items-center justify-center text-red-700 text-xl w-7 h-7 hover:text-white rounded-lg hover:bg-[#ef5924]/60"
              >
                x
              </button>

              <label className="my-3 text-lg text-gray-800 font-bold flex items-start">
                Formation #{index + 1}
              </label>

              {/* INPUTS */}
              <div className="grid grid-cols-2 gap-5 w-full place-content-center">
                {/* LEFT SIDE */}
                <div className="flex flex-col items-start">
                  <label className="py-1 text-sm text-gray-800 font-medium">
                    Établissement
                  </label>
                  <input
                    type="text"
                    value={formation.etablissement}
                    onChange={(e) =>
                      setFieldFormation(index, "etablissement", e.target.value)
                    }
                    placeholder="nom de l'université/l'école"
                    className="
                 shadow-sm placeholder-gray-400 placeholder-opacity-70  text-sm my-2 w-full mb-4 px-4 h-8 border border-gray-300  bg-white rounded-md focus:outline-none focus:ring-2 focus:ring-[#3d975d]"
                  />

                  <label className="py-1 text-sm text-gray-800 font-medium">
                    Diplome
                  </label>
                  <input
                    type="text"
                    value={formation.diplome}
                    onChange={(e) =>
                      setFieldFormation(index, "diplome", e.target.value)
                    }
                    placeholder="Ex: Licence, Master, Baccalauréat"
                    className=" shadow-sm placeholder-gray-400 placeholder-opacity-70  text-sm  my-2
                    w-full mb-4 px-4 h-8 border border-gray-300  bg-white rounded-md focus:outline-none focus:ring-2 focus:ring-[#3d975d]"
                  />

                  <label className="py-1 text-sm text-gray-800 font-medium">
                    Domaine d'études
                  </label>
                  <input
                    type="text"
                    value={formation.domaine}
                    onChange={(e) =>
                      setFieldFormation(index, "domaine", e.target.value)
                    }
                    placeholder="Ex: Science et technologie"
                    className=" shadow-sm placeholder-gray-400 placeholder-opacity-70  text-sm  my-2
                    w-full mb-4 px-4 h-8 border border-gray-300  bg-white rounded-md focus:outline-none focus:ring-2 focus:ring-[#3d975d]"
                  />
                </div>

                {/* RIGHT SIDE */}
                <div className="flex flex-col items-start">
                  <div className="flex w-full gap-5">
                    <label className="text-left py-1 flex-1  text-sm text-gray-800 font-medium">
                      Année début
                    </label>
                    <label className="text-left py-1  flex-1 text-sm text-gray-800 font-medium">
                      Année fin
                    </label>
                  </div>
                  <div className="flex w-full gap-2">
                    <input
                      type="text"
                      value={formation.anneeDebut}
                      onChange={(e) =>
                        setFieldFormation(index, "anneeDebut", e.target.value)
                      }
                      placeholder="2020"
                      className=" shadow-sm placeholder-gray-400 placeholder-opacity-70  text-sm  my-2
                    w-full mb-4 px-4  h-8 border border-gray-300  bg-white rounded-md focus:outline-none focus:ring-2 focus:ring-[#3d975d]"
                    />
                    <input
                      type="text"
                      value={formation.anneeFin}
                      onChange={(e) =>
                        setFieldFormation(index, "anneeFin", e.target.value)
                      }
                      placeholder="2023"
                      className=" shadow-sm placeholder-gray-400 placeholder-opacity-70  text-sm  my-2
                    w-full mb-4  px-4 h-8 border border-gray-300  bg-white rounded-md focus:outline-none focus:ring-2 focus:ring-[#3d975d]"
                    />
                  </div>

                  <label className="py-1 text-sm text-gray-800 font-medium">
                    Note/Mention
                  </label>
                  <input
                    type="text"
                    value={formation.note}
                    onChange={(e) =>
                      setFieldFormation(index, "note", e.target.value)
                    }
                    placeholder="Ex: 15.50 / Bien"
                    className=" shadow-sm placeholder-gray-400 placeholder-opacity-70  text-sm  my-2
                    w-full mb-4 px-4 h-8 border border-gray-300  bg-white rounded-md focus:outline-none focus:ring-2 focus:ring-[#3d975d]"
                  />

                  <label className="py-1 text-sm text-gray-800 font-medium">
                    Pays d'obtention du diplome
                  </label>
                  <input
                    type="text"
                    value={formation.pays}
                    onChange={(e) =>
                      setFieldFormation(index, "pays", e.target.value)
                    }
                    placeholder="Algérie"
                    className=" shadow-sm placeholder-gray-400 placeholder-opacity-70  text-sm  my-2
                    w-full mb-4 px-4 h-8 border border-gray-300  bg-white rounded-md focus:outline-none focus:ring-2 focus:ring-[#3d975d]"
                  />
                </div>
              </div>
            </div>
          ))
        )}

        {/* MOTIVATION */}
        <label className="mt-10 mb-4 text-base text-gray-800 font-medium">
          Lettre de motivation
        </label>
        <textarea
          id="description"
          value={step2Data.motivation}
          onChange={(e) => setFieldStep2("motivation", e.target.value)}
          placeholder="Décris ta motivation ..."
          className="w-full h-24 bg-white px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-[#3d975d]"
        />

        {/* DOCUMENTS */}

        <div className="flex m-10 justify-center items-center gap-2">
          <IoDocumentTextOutline className="text-2xl text-[#306843]" />
          <label className="   text-2xl text-[#306843] font-bold">
            Documents Requis
          </label>
        </div>
        <div className=" w-full grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div>
            <input type="file" id="fileInput" className="hidden" />

            <label className=" my-5   text-base text-gray-800 font-medium">
              Diplômes et relevés de notes
            </label>
            <label
              htmlFor="fileInput"
              className="hover:cursor-pointer rounded-2xl mt-5 h-20 text-gray-500  w-full  flex flex-col  justify-center items-center border border-dashed border-gray-400  "
            >
              <LuUpload className="text-3xl" />
              <p className="text-xs">Cliquez pour sélectionner les fichiers</p>
            </label>
          </div>
          <div>
            <input type="file" id="fileInput" className="hidden" />

            <label className=" my-5   text-base text-gray-800 font-medium">
              Copie du passeport
            </label>
            <label
              htmlFor="fileInput"
              className="hover:cursor-pointer rounded-2xl mt-5 h-20 text-gray-500  w-full  flex flex-col  justify-center items-center border border-dashed border-gray-400  "
            >
              <LuUpload className="text-3xl" />
              <p className="text-xs">Cliquez pour sélectionner les fichiers</p>
            </label>
          </div>
          <div>
            <input type="file" id="fileInput" className="hidden" />

            <label className=" my-5   text-base text-gray-800 font-medium">
              Curriculum Vitae
            </label>
            <label
              htmlFor="fileInput"
              className="hover:cursor-pointer rounded-2xl mt-5 h-20 text-gray-500  w-full  flex flex-col  justify-center items-center border border-dashed border-gray-400  "
            >
              <LuUpload className="text-3xl" />
              <p className="text-xs">Cliquez pour sélectionner les fichiers</p>
            </label>
          </div>
          <div>
            <input type="file" id="fileInput" className="hidden" />

            <label className=" my-5   text-base text-gray-800 font-medium">
              Certificats de langue
            </label>
            <label
              htmlFor="fileInput"
              className="hover:cursor-pointer rounded-2xl mt-5 h-20 text-gray-500  w-full  flex flex-col  justify-center items-center border border-dashed border-gray-400  "
            >
              <LuUpload className="text-3xl" />
              <p className="text-xs">Cliquez pour sélectionner les fichiers</p>
            </label>
          </div>
        </div>
      </div>

      {/* NAV BUTTONS */}
      <div className="w-full flex justify-between mt-20">
        <button
          type="button"
          onClick={decrementStepbutton}
          className="flex justify-center items-center gap-2 px-4 py-2 rounded-lg bg-[#306843] hover:bg-[#306843]/50 text-white"
        >
          <GrFormPreviousLink />
          Précédent
        </button>
        <button className="flex justify-center items-center gap-2 px-4 py-2 rounded-lg bg-[#306843] hover:bg-[#306843]/50 text-white">
          Suivant
          <GrFormNextLink />
        </button>
      </div>
    </form>
  );
}

export default AcademicInfos;
