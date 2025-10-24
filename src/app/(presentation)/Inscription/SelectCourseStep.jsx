"use client";
import React, { useEffect, useRef, useState } from "react";
import { FaGraduationCap } from "react-icons/fa";
import axios from "axios";
import { GrFormPreviousLink, GrFormNextLink } from "react-icons/gr";
import Inscriptionstepper from "@/app/Inscriptionstepper/page";
import TextField from "@mui/material/TextField";
import Autocomplete from "@mui/material/Autocomplete";
import fil from "/src/filiere_lmd.json";
import univ from "/src/universities_algeria_partial.json";
import { AnimatePresence, motion } from "framer-motion";
import { IoMdAdd } from "react-icons/io";
import { IoBookSharp } from "react-icons/io5";
import { choiceStore } from "@/store/choiceStore";
import { RiResetLeftFill } from "react-icons/ri";

function SelectCourseStep({ submitIncrementStep, decrementStep }) {
  const topRef = useRef(null);
  const divRefs = useRef({});
  const lastchoiceRef = useRef(null);
  const emptyStateRef = useRef(null);
  const scrollTargetRef = useRef(null);

  const nextsubmit = (e) => {
    e.preventDefault();
    submitIncrementStep();
  };

  const decrementStepbutton = () => {
    decrementStep();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const options = ["Licence", "Master", "Doctorat", "Baccalauréat"];
  const [filieres, setFilieres] = useState(fil);
  const [universities, setUniversities] = useState(univ);

  const [selectedFiliere, setSelectedFiliere] = useState(null);
  const [DomaineFromFiliere, setDomaineFromFiliere] = useState(null);

  const {
    choices,
    addchoice,
    removechoix,
    updateChoice,
    updateCampus,
    resetOrdre,
  } = choiceStore();

  useEffect(() => {
    setDomaineFromFiliere(selectedFiliere);
  }, [selectedFiliere]);

  const choix = [
    "1er Choix",
    "2ème Choix",
    "3ème Choix",
    "4ème Choix",
    "5ème Choix",
    "6ème Choix",
  ];

  // --- ADD ---
  const addcourse = () => {
    addchoice();
    setTimeout(() => {
      scrollTargetRef.current = lastchoiceRef.current;
    });
  };

  // --- DELETE ---
  const closechoice = (id) => {
    const index = choices.findIndex((c) => c.id === id);
    removechoix(id);

    setTimeout(() => {
      if (index > 0 && divRefs.current[index - 1]) {
        scrollTargetRef.current = divRefs.current[index - 1];
      } else {
        scrollTargetRef.current = topRef.current;
      }
    });
  };

  // --- SCROLL HANDLER (unified) ---
  useEffect(() => {
    const timer = setTimeout(() => {
      if (scrollTargetRef.current) {
        scrollTargetRef.current.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
        scrollTargetRef.current = null;
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [choices]);

  // --- Empty State Animation ---
  const [showFirst, setShowFirst] = useState(choices.length === 0);
  useEffect(() => {
    if (choices.length === 0) {
      const timeout = setTimeout(() => setShowFirst(true), 500);
      return () => clearTimeout(timeout);
    } else {
      setShowFirst(false);
    }
  }, [choices]);

  return (
    <form ref={topRef}>
      <div className="flex flex-col w-full items-center justify-center ">
        <h6 className="text-[#306843] text-4xl font-medium my-5 mt-10">
          Sélection des Formations
        </h6>
        <p className="text-gray-600 text-xl font-semibold mx-10 mb-10 leading-loose">
          Choisissez librement les formations qui correspondent à vos ambitions
          académiques et professionnelles ! Il vous suffit d’entrer les codes
          que vous avez repérés dans l’onglet Recherche offre de formation
        </p>
      </div>

      <div className="mt-8 mx-10 flex justify-between items-center w-full ">
        <label className="text-xl text-[#306843] font-bold">
          Ordonnez vos choix:
        </label>
      </div>
      <p className="mx-10 text-gray-600 text-lg font-semibold leading-loose">
        Vous avez droit à un maximum de six (6) choix, veuillez les classer
        selon votre ordre de priorité
      </p>

      <div className="w-full mt-5 flex items-end justify-end">
        <button
          onClick={addcourse}
          type="button"
          className={`mr-10 flex justify-center items-center 
          gap-2 px-6 py-3 border rounded-lg bg-white
           hover:bg-[#ef5924]/60 hover:text-white
             text-gray-800 transition disabled:opacity-50
            ${
              choices.length >= 6
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-orange-500"
            }`}
        >
          <IoMdAdd />
          Ajouter un choix de formation
        </button>
      </div>

      {showFirst ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col w-full items-center justify-center mt-10 rounded-lg text-center"
        >
          <div
            className="flex flex-col w-full items-center justify-center mt-10 rounded-lg text-center"
            ref={emptyStateRef}
          >
            <IoBookSharp className="w-15 h-15 text-[#306843]/40 " />
            <p className="text-[#306843]/50 text-xl">
              Aucune formation sélectionnée
            </p>
            <p className="text-gray-400 text-lg">
              Choisissez au moins une formation pour continuer votre inscription
            </p>
          </div>
        </motion.div>
      ) : (
        <AnimatePresence>
          {choices.map((choice, index) => (
            <motion.div
              key={choice.id}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -50 }}
              transition={{ duration: 0.5 }}
              ref={(el) => (divRefs.current[index] = el)}
            >
              <section
                className="w-full flex items-center justify-center "
                ref={index === choices.length - 1 ? lastchoiceRef : null}
              >
                <div className="flex flex-col p-10 mt-10 items-start justify-start border border-gray-300 w-5/6">
                  <button
                    type="button"
                    onClick={() => closechoice(choice.id)}
                    className="self-end font-semibold flex items-center justify-center text-red-700 text-xl w-7 h-7 hover:text-white rounded-lg hover:bg-[#ef5924]/60"
                  >
                    x
                  </button>
                  <h6 className="mb-3 text-gray-600 text-2xl font-semibold">
                    Formation sélectionnée :
                    <span className="text-[#ef5924] mx-2">#{index + 1}</span>
                  </h6>

                  {/* Formation Autocomplete */}
                  <Autocomplete
                    key={choice.id}
                    className="w-full bg-white shadow-sm rounded-2xl mt-2"
                    options={filieres}
                    getOptionLabel={(option) =>
                      option
                        ? `${option.identifiant} -- ${option.ll_filiere}`
                        : ""
                    }
                    renderOption={(props, option) => (
                      <li
                        key={option.identifiant}
                        {...props}
                        className="flex items-center px-4 py-2 cursor-pointer hover:bg-[#306843]/40 focus:bg-[#306843]/30 active:bg-[#306843]/40"
                      >
                        <span className="text-[#ef5924] font-semibold mr-2">
                          {option.identifiant}
                        </span>
                        <span className="text-gray-700">
                          -- {option.ll_filiere}
                        </span>
                      </li>
                    )}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        height: 45,
                        borderRadius: "12px",
                        "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                          borderColor: "#306843",
                        },
                      },
                      "& .MuiInputLabel-root.Mui-focused": {
                        color: "#306843",
                      },
                    }}
                    value={choice.name || null} // store the whole object here
                    onChange={(event, newValue) => {
                      updateChoice(choice.id, "name", newValue); // store the whole filiere object
                    }}
                    renderInput={(params) => (
                      <TextField {...params} label="Choisir une formation" />
                    )}
                  />

                  {/* Domaine + Niveau */}
                  <div className="grid grid-cols-2 gap-x-5 mt-3 w-full">
                    <label className="py-1 text-xl text-[#306843] font-semibold">
                      domaine d'étude :
                    </label>
                    <label className="py-1 text-xl text-[#306843] font-semibold">
                      Niveau souhaité :
                    </label>
                    <label className="shadow-sm text-base my-2 p-2 line-clamp-1 w-full mb-4 px-4 h-12 border border-gray-300 bg-white rounded-md">
                      {/*selectedFiliere ? `${selectedFiliere.domainelmd}` : ""*/}
                      {choice.name ? choice.name.domainelmd : ""}
                    </label>
                    <select
                      value={choice.niveau || ""} // 👈 bind to store
                      onChange={(e) =>
                        updateChoice(choice.id, "niveau", e.target.value)
                      }
                      className="shadow-sm text-base w-full mt-2 px-4 h-12 border border-gray-300 bg-white rounded-md focus:outline-none focus:ring-2 focus:ring-[#3d975d]"
                    >
                      <option value="">choisir le type diplome</option>
                      <option value="licence">Licence (3 ans)</option>
                      <option value="master">Master (2 ans)</option>
                      <option value="doctorat">Doctorat (3-4 ans)</option>
                      <option value="Ingenieur">Ingenieur (5 ans)</option>
                      <option value="baccalaureat">Docteur</option>
                      <option value="autre">autre</option>
                    </select>
                  </div>

                  {/* Campus */}
                  <label className="pb-3 mt-1 text-xl text-[#306843] font-semibold">
                    Campus préféré :
                  </label>
                  <div className="grid grid-cols-3 w-full gap-5">
                    {[0, 1, 2].map((i) => {
                      // list of campuses already chosen for this choice
                      const alreadyChosen = choice.campuses
                        .filter(Boolean)
                        .map((c) => c.id);

                      return (
                        <Autocomplete
                          key={i}
                          value={choice.campuses[i]}
                          onChange={(_, value) =>
                            updateCampus(choice.id, i, value)
                          }
                          className="w-full bg-white shadow-sm rounded-2xl"
                          options={universities.filter(
                            (u) =>
                              !alreadyChosen.includes(u.id) ||
                              u.id === choice.campuses[i]?.id
                          )}
                          getOptionLabel={(option) => option?.name || ""}
                          renderOption={(props, option) => (
                            <li
                              {...props}
                              className="flex items-center px-4 py-2 cursor-pointer hover:bg-[#306843]/40 focus:bg-[#306843]/30 active:bg-[#306843]/40"
                            >
                              <span className="text-gray-600 font-semibold mr-2">
                                {option.name}
                              </span>
                            </li>
                          )}
                          sx={{
                            "& .MuiOutlinedInput-root": {
                              borderRadius: "12px",
                              "&.Mui-focused .MuiOutlinedInput-notchedOutline":
                                {
                                  borderColor: "#306843",
                                },
                            },
                            "& .MuiInputLabel-root.Mui-focused": {
                              color: "#306843",
                            },
                          }}
                          renderInput={(params) => (
                            <TextField {...params} label={`Choix ${i + 1}`} />
                          )}
                        />
                      );
                    })}
                  </div>

                  {/* Radio Buttons */}
                  <div className="mt-5  ">
                    <label className="text-xl text-[#306843] font-semibold">
                      Ordre de priorité *
                    </label>
                    <div className="flex gap-10 items-center">
                      <div className="  mt-2 grid grid-cols-2 gap-x-10">
                        {choix.map((option) => {
                          const isTaken = choices.some(
                            (c) => c.ordre === option && c.id !== choice.id
                          );

                          return (
                            <label
                              key={option}
                              className={`flex items-center gap-2 mb-2 cursor-pointer ${
                                isTaken ? "opacity-70 cursor-not-allowed" : ""
                              }`}
                            >
                              <input
                                type="radio"
                                value={option}
                                onChange={(e) =>
                                  updateChoice(
                                    choice.id,
                                    "ordre",
                                    e.target.value
                                  )
                                }
                                name={`choices-${choice.id}`}
                                checked={choice.ordre === option}
                                disabled={isTaken}
                                className="w-4 h-4 accent-[#ef5924]"
                              />
                              <span>{option}</span>
                            </label>
                          );
                        })}
                      </div>
                      <button
                        type="button"
                        onClick={() => resetOrdre(choice.id)} // ✅ reset only this block
                        className="p-2 text-sm rounded-full w-fit  bg-white text-[#ef5924] hover:bg-[#ef5924]/60 hover:cursor-pointer"
                      >
                        <RiResetLeftFill className=" text-2xl" />
                      </button>
                    </div>
                  </div>
                </div>
              </section>
            </motion.div>
          ))}
        </AnimatePresence>
      )}

      <div className="w-full flex justify-between mt-40">
        <button
          type="button"
          onClick={decrementStepbutton}
          className="flex justify-center items-center gap-2 px-4 py-2 rounded-lg bg-[#306843] hover:bg-[#306843]/50 text-white transition disabled:opacity-50"
        >
          <GrFormPreviousLink />
          Précédent
        </button>

        <button className="flex justify-center items-center gap-2 px-4 py-2 rounded-lg bg-[#306843] hover:bg-[#306843]/50 text-white transition disabled:opacity-50">
          Suivant
          <GrFormNextLink />
        </button>
      </div>
    </form>
  );
}

export default SelectCourseStep;
