import React from "react";
import { FcDiploma1 } from "react-icons/fc";
import { GiGraduateCap } from "react-icons/gi";

function DiplomaSection() {
  return (
    <section className=" bg-gray-50 p-10 flex  flex-col justify-center items-center ">
      <h1 className="text-5xl text-gray-800  p-2 mb-4 ">Diplômes Délivrés</h1>
      <div className="grid grid-cols-4 gap-10 animate-slideDown">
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
    </section>
  );
}

export default DiplomaSection;
