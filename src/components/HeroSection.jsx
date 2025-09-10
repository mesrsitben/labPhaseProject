"use client";

import React from "react";
import { GiGraduateCap } from "react-icons/gi";
import { IoIosPeople } from "react-icons/io";
import { FaLongArrowAltRight } from "react-icons/fa";
import { FaCalendarAlt } from "react-icons/fa";
import { motion } from "framer-motion";

function HeroSection() {
  return (
    <section className="mt-105  sm:mt-40  border  bg-gradient-to-r from-[#27613a] to-[#36744b] grid md:grid-cols-1 xl:grid-cols-2">
      <div className=" animate-slideUp container px-10 py-10">
        <h1 className="text-5xl text-white py-10">
          Étudier en <span className="text-[#ef5924]">Algérie</span>
        </h1>
        <p className="text-white text-xl">
          L'Algérie offre une éducation de qualité supérieure avec des
          programmes diversifiés, un riche patrimoine culturel et des
          opportunités exceptionnelles pour les étudiants internationaux dans un
          environnement académique stimulant.
        </p>

        <div className="grid grid-cols-2 gap-1 mt-8 ">
          <div className="flex">
            <GiGraduateCap className=" my-1 mx-2  w-10 h-10 p-1  rounded-xl font-xs lg:font-lg text-[#ef5924] bg-[#ef5924]/30" />
            <div className="  px-2">
              <h1 className="text-white ">Formations d'Excellences</h1>
              <h1 className="text-white ">Programmes reconnus</h1>
            </div>
          </div>

          <div className="flex ">
            <IoIosPeople className=" my-1 mx-2 w-10 h-10 p-1  rounded-xl font-xs lg:font-lg text-[#ef5924] bg-[#ef5924]/30" />
            <div className="  px-2">
              <h1 className="text-white ">Communauté</h1>
              <h1 className="text-white ">Étudiants etrangers</h1>
            </div>
          </div>
          <li
            className=" list-none absolute bg-[#ef5924] opacity-0 w-6 h-6 animate-float2"
            style={{ left: "10%", bottom: 0, animationDelay: "0s" }}
          ></li>

          <li
            className=" list-none absolute bg-[#ef5924] opacity-40 w-10 h-5 animate-float3"
            style={{ left: "50%", bottom: 20, animationDelay: "0s" }}
          ></li>

          <li
            className="list-none absolute bg-[#ef5924] opacity-50 w-10 h-10 animate-float2"
            style={{ left: "80%", bottom: 0, animationDelay: "0s" }}
          ></li>
        </div>
        <button
          className=" ml-10 flex  items-center mt-8 text-white text-lg   rounded-md px-4 py-2
         bg-gradient-to-r from-[#ef5924] to-[#d9481d]   shadow-md 
  transition-all duration-300 ease-out
  hover:bg-gradient-to-r hover:from-[#ef5924] hover:to-[#ce4d1e] 
  hover:scale-105 hover:shadow-xl hover:-translate-y-1"
        >
          <FaCalendarAlt className="mx-2 " />
          Calendrier Des Inscriptions
          <FaLongArrowAltRight className="mx-2 mt-1 " />
        </button>
      </div>
      <div className="animate-fadeIn relative m-15 ">
        <img src="/5.jpg" className=" relative rounded-4xl " />
        <div className="absolute  -top-6 -right-6  bg-white   rounded-xl p-2 shadow-medium   animate-[float_4s_ease-in-out_infinite]">
          <div className="text-center  ">
            <div className="text-xl font-bold text-primary">10K+</div>
            <div className="text-xs text-muted-foreground">Étudiants</div>
          </div>
        </div>
        <div className="absolute  -bottom-6 -left-6  bg-white   rounded-xl p-2 shadow-medium   animate-[float_4s_ease-in-out_infinite]">
          <div className="text-center  ">
            <div className="text-xl font-bold text-primary">100+</div>
            <div className="text-xs text-muted-foreground">Universités</div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
