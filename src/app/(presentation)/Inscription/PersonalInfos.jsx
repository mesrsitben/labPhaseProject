"use client";
import React, { useEffect, useState } from "react";
import { FaGraduationCap } from "react-icons/fa";
import axios from "axios";
import { GrFormPreviousLink } from "react-icons/gr";
import { GrFormNextLink } from "react-icons/gr";
import Inscriptionstepper from "@/app/Inscriptionstepper/page";

function PersonalInfos({ submitIncrementStep, step, decrementStep }) {
  const [name, setName] = useState("");
  const [famillyName, setFamillyName] = useState("");
  const [birthday, setBirthday] = useState("");
  const [countries, setCountries] = useState([]);
  const [country, setCountry] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [passport, setpassport] = useState("");

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const res = await axios.get(
          "https://restcountries.com/v3.1/all?fields=name"
        );
        const countryNames = res.data.map((c) => c.name.common).sort();
        setCountries(countryNames); // runs only AFTER the fetch is done
      } catch (err) {
        console.error(err);
      }
    };

    fetchCountries();
  }, []);

  // get the current day
  const todayy = new Date().toISOString().split("T")[0];

  const nextsubmit = (e) => {
    e.preventDefault();
    submitIncrementStep();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <form onSubmit={nextsubmit}>
      <div className="grid grid-cols-2 gap-5  w-full place-content-center">
        <div className="">
          <h6 className=" flex flex-col items-center justify-center text-[#306843] text-xl font-medium  m-5">
            Informations Personnelles
          </h6>
          <label className="py-1   text-sm text-gray-800 font-medium">
            Nom de famille
          </label>
          <input
            type="text"
            value={famillyName} // controlled by state
            onChange={(e) => setFamillyName(e.target.value)} // update state
            required
            placeholder="votre nom de famille"
            className=" shadow-sm placeholder-gray-400 placeholder-opacity-70  text-sm  my-2
                    w-full mb-4 px-4 h-8 border border-gray-300  bg-white rounded-md focus:outline-none focus:ring-2 focus:ring-[#3d975d]"
          />
          <label className="py-1   text-sm text-gray-800 font-medium">
            Prénom
          </label>
          <input
            type="text"
            value={name} // controlled by state
            onChange={(e) => setName(e.target.value)} // update state
            required
            placeholder="votre prénom"
            className="shadow-sm placeholder-gray-400 placeholder-opacity-70  text-sm  my-2
                    w-full mb-4 px-4 h-8 border border-gray-300  bg-white rounded-md focus:outline-none focus:ring-2 focus:ring-[#3d975d]"
          />

          <label className="py-1   text-sm text-gray-800 font-medium">
            Date de naissance
          </label>
          <input
            type="date"
            required
            id="birthday"
            name="birthday"
            max={todayy}
            placeholder="JJ/MM/AA"
            value={birthday}
            onChange={(e) => setBirthday(e.target.value)}
            className="shadow-sm placeholder-gray-400 placeholder-opacity-70
                      text-sm  my-2 w-full mb-4 px-4 h-8 border border-gray-300 
                       bg-white rounded-md focus:outline-none focus:ring-2 focus:ring-[#3d975d]"
          />
          <label className="py-1   text-sm text-gray-800 font-medium">
            Nationalité
          </label>

          <select
            required
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            className=" text-sm  my-2
                    w-full mb-4 px-4 h-8 border border-gray-300 text-gray-800 bg-white
                     rounded-md  shadow-sm focus:outline-none focus:ring-2 focus:ring-[#3d975d]
                       transition-all duration-200 focus:shadow-md "
          >
            <option value="">choisir un pays</option>
            {countries.map((country) => (
              <option
                key={country}
                value={country}
                className="hover:bg-green-400"
              >
                {country}
              </option>
            ))}
          </select>
        </div>
        <div className="">
          <h6 className=" flex flex-col items-center justify-center text-[#306843] text-xl font-medium  m-5">
            Informations de Contact
          </h6>
          <label className="py-1   text-sm text-gray-800 font-medium">
            Email
          </label>
          <input
            type="email"
            required
            value={email}
            placeholder="example@email.com"
            onChange={(e) => {
              setEmail(e.target.value);
            }}
            className="placeholder-gray-400 placeholder-opacity-70  text-sm  my-2
                    w-full mb-4 px-4 h-8 border border-gray-300  bg-white rounded-md focus:outline-none focus:ring-2 focus:ring-[#3d975d]"
          />
          <label className="py-1   text-sm text-gray-800 font-medium">
            Téléphone
          </label>
          <input
            type="tel"
            required
            placeholder="+213 555 123 456"
            pattern="^\+?[0-9\s-]{8,15}$"
            value={phone} // controlled by state
            onChange={(e) => setPhone(e.target.value)} // update state
            className="placeholder-gray-400 placeholder-opacity-70  text-sm  my-2
                    w-full mb-4 px-4 h-8 border border-gray-300  bg-white rounded-md focus:outline-none focus:ring-2 focus:ring-[#3d975d]"
          />
          <label className="py-1   text-sm text-gray-800 font-medium">
            Numéro de passeport
          </label>
          <input
            type="text"
            required
            placeholder="Numéro de passeport"
            pattern="^[A-Za-z0-9]{6,12}$"
            title="le numero de passeport doit contenir entre 6–12 characteres"
            value={passport} // controlled by state
            onChange={(e) => setpassport(e.target.value)} // update state
            className="placeholder-gray-400 placeholder-opacity-70  text-sm  my-2
                    w-full mb-4 px-4 h-8 border border-gray-300  bg-white rounded-md focus:outline-none focus:ring-2 focus:ring-[#3d975d]"
          />
        </div>
      </div>
      <div className="w-full flex justify-between mt-20">
        <button
          disabled={step === 1}
          type="button"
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

export default PersonalInfos;
