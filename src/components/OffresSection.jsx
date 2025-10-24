"use client";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import React, { useState } from "react";
import { GiDiploma } from "react-icons/gi";
import { IoIosTimer } from "react-icons/io";
import { IoPeople } from "react-icons/io5";
import domains from "/src/domaine_enrichi.json";

function OffresSection() {
  const [domaines, setDomaines] = useState(domains);

  return (
    <section className=" bg-gray-50 p-10 flex  flex-col justify-center items-center">
      <h1 className="text-5xl text-gray-800">
        Formations Par Domaine d'études
      </h1>
      <p className="my-8 text-lg text-gray-800">
        Découvrez nos programmes reconnus et les diplômes délivrés à travers les
        principaux domaines de formation disponibles :
      </p>

      <div className="w-full max-w-6xl mx-auto">
        <Carousel>
          <CarouselContent className="p-1 transition-transform duration-200 ease-in-out">
            {domaines.map((domaine) => (
              <CarouselItem
                key={domaine.id}
                className="md:basis-1/3 lg:basis-1/3"
              >
                <div className="bg-white p-5 m-1 rounded-2xl shadow-lg h-full">
                  <h1 className="line-clamp-1 text-lg font-bold text-[#ef5924]">
                    {domaine.ll_domaine}
                  </h1>
                  <h1 className="text-xs italic mb-4">
                    Mathématiques, Physique, Chimie
                  </h1>

                  {/* Icons Section */}
                  <div className="grid grid-cols-3 mb-5 justify-center items-center">
                    <div className="flex flex-col m-2 items-center">
                      <GiDiploma className="text-[#27613a] mb-2 w-8 h-8" />
                      <h6 className="text-xs font-bold">L,M,D,ING</h6>
                      <p className="text-xs text-gray-700">Diplome</p>
                    </div>

                    <div className="flex flex-col m-2 items-center">
                      <IoPeople className="text-[#27613a] mb-2 w-8 h-8" />
                      <h6 className="text-xs font-bold">
                        {domaine.nb_etudiants}
                      </h6>
                      <p className="text-xs text-gray-700">Etudiants</p>
                    </div>

                    <div className="flex flex-col m-2 items-center">
                      <IoIosTimer className="text-[#27613a] mb-2 w-8 h-8" />
                      <h6 className="text-xs font-bold"> {domaine.duree} </h6>
                      <p className="text-xs text-gray-700">Durée</p>
                    </div>
                  </div>

                  {/* Specialties */}
                  <h4 className="font-bold text-sm my-2">
                    Spécialités principales:
                  </h4>
                  <div className="flex flex-wrap gap-2 mb-2">
                    {domaine.specialites.map((specialite, index) => (
                      <p
                        key={index}
                        className="text-xs border rounded-xl px-2 py-1 font-bold text-gray-800"
                      >
                        {specialite}
                      </p>
                    ))}
                  </div>

                  {/* Button */}
                  <button
                    className="mt-4  text-white rounded-xl px-5 py-1 w-full 
                    bg-gradient-to-r from-[#27613a] via-[#2f7a4a] to-[#3d975d] 
                  hover:opacity-90 hover:scale-105 transition-all duration-300"
                  >
                    Voir les détails
                  </button>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>

          {/* Controls */}
          <CarouselPrevious className="bg-[#ef5924]/80 text-white hover:bg-[#ef5924]" />
          <CarouselNext className="bg-[#ef5924]/80 text-white hover:bg-[#ef5924]" />
        </Carousel>
      </div>
    </section>
  );
}

export default OffresSection;
