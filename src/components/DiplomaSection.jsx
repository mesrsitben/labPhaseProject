"use client";

import React from "react";
import { FcDiploma1 } from "react-icons/fc";
import { GiGraduateCap } from "react-icons/gi";
import { motion, useInView } from "framer-motion";

import { useRef } from "react";

function DiplomaSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { amount: 0.3 }); // trigger when 30% is visible

  return (
    <section className=" bg-gray-50 p-10 flex  flex-col justify-center items-center ">
      <h1 className="text-5xl text-gray-800  p-2 mb-4 animate-fadeIn  ">
        Diplômes Délivrés
      </h1>
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="grid grid-cols-4 gap-10 animate-slideUp">
          <div className="flex flex-col items-center m-2  px-5 py-2">
            <GiGraduateCap className=" my-1 mx-2  w-10 h-10 p-1  rounded-xl font-xs lg:font-lg text-[#ef5924] bg-[#27613a]/50" />

            <p className="font-bold text-gray-800 text-lg m-1">Licence</p>
            <p className="text-[#ef5924] text-sm m-1 font-bold"> 3 ans </p>
            <p className=" text-gray-700 text-sm m-1">
              Premier cycle universitaire
            </p>
          </div>
          <div className="flex flex-col items-center m-2  px-5 py-2">
            <GiGraduateCap className=" my-1 mx-2  w-10 h-10 p-1  rounded-xl font-xs lg:font-lg text-[#ef5924] bg-[#27613a]/50" />

            <p className="font-bold text-gray-800 text-lg m-1">Master</p>
            <p className="text-[#ef5924] text-sm m-1 font-bold"> 2 ans </p>
            <p className=" text-gray-700 text-sm m-1">
              Deuxieme cycle universitaire
            </p>
          </div>
          <div className="flex flex-col items-center m-2  px-5 py-2">
            <GiGraduateCap className=" my-1 mx-2  w-10 h-10 p-1  rounded-xl font-xs lg:font-lg text-[#ef5924] bg-[#27613a]/50" />

            <p className="font-bold text-gray-800 text-lg m-1">Doctorat</p>
            <p className="text-[#ef5924] text-sm m-1 font-bold"> 3-4 ans </p>
            <p className=" text-gray-700 text-sm m-1">
              Troisieme cycle universitaire
            </p>
          </div>
          <div className="flex flex-col items-center m-2  px-5 py-2">
            <GiGraduateCap className=" my-1 mx-2  w-10 h-10 p-1  rounded-xl font-xs lg:font-lg text-[#ef5924] bg-[#27613a]/50" />

            <p className="font-bold text-gray-800 text-lg m-1">Ingénieur</p>
            <p className="text-[#ef5924] text-sm m-1 font-bold"> 5 ans </p>
            <p className=" text-gray-700 text-sm m-1">cycle classique</p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export default DiplomaSection;
