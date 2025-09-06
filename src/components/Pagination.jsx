"use client";

import React, { useState } from "react";
import domains from "/src/domaine.json";
import Pagination2 from "./Pagination2";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

function Pagination() {
  const [domaines, setDomaines] = useState(domains);

  const [currentPage, setCurrentPage] = useState(1);
  const [postPerPage, setPostPerPage] = useState(3);

  const lastPostIndex = currentPage * postPerPage;
  const firstPostIndex = lastPostIndex - postPerPage;
  const currentPageElements = domaines.slice(firstPostIndex, lastPostIndex);
  return (
    <div className="">
      <div className="grid grid-cols-3 gap-5 justify-center items-center">
        {currentPageElements.map((domaine) => (
          <div key={domaine.id}>
            <div className="bg-white p-5 rounded-2xl shadow-lg w-100 ">
              <h1 className=" line-clamp-1 text-lg font-bold text-[#ef5924] ">
                {domaine.ll_domaine}
              </h1>
              <h1 className="text-xs italic mb-4">
                Mathématiques, Physique, Chimie
              </h1>

              <div className="grid grid-cols-3  mb-5  justify-center items-center">
                <div className="flex flex-col m-2 items-center">
                  <h6 className="text-xs font-bold">L,M,D,ING</h6>
                  <p className="text-xs text-gray-700">Diplome</p>
                </div>

                <div className="flex flex-col m-2 items-center">
                  <h6 className="text-xs font-bold">+20k</h6>
                  <p className="text-xs text-gray-700">Etudiants</p>
                </div>

                <div className="flex flex-col m-2  justify-center items-center">
                  <h6 className="text-xs font-bold">5-8</h6>
                  <p className="text-xs text-gray-700">Durée</p>
                </div>
              </div>

              <h4 className="font-bold text-sm my-2">
                Spécialités principales:
              </h4>
              <div className="flex gap-2 mb-2">
                <p className="text-xs border rounded-xl px-2 py-1 font-bold text-gray-800">
                  Intelligence Artificielle
                </p>
                <p className="text-xs border rounded-xl px-2 py-1 font-bold text-gray-800">
                  Génie Civil
                </p>
                <p className="text-xs border rounded-xl px-2 py-1 font-bold text-gray-800">
                  Électronique
                </p>
              </div>
              <button
                className=" mt-4  bg-gray-200 text-gray-700 rounded-xl  px-5 py-1 w-full 
                    hover:bg-gray-300  hover:scale-105 transition-all duration-300
                    "
              >
                Voir les details
              </button>
            </div>
          </div>
        ))}
        <Pagination2
          totalList={domaines.length}
          postPerPage={postPerPage}
          setCurrentPage={setCurrentPage}
        />
      </div>

      <div className="w- mx-30 gap-10 ">
        <Carousel>
          <CarouselContent>
            {Array.from({ length: 9 }).map((_, index) => (
              <CarouselItem
                key={index}
                className="md:basis-1/3  gap-12 lg:basis-1/3"
              >
                <div className="flex aspect-square items-center justify-center rounded-xl border bg-gray-100 text-2xl font-bold shadow">
                  {index + 1}
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </div>
  );
}

export default Pagination;
