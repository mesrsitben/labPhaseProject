import React from "react";
import { PiStudentBold } from "react-icons/pi";
import { MdOutlineMail } from "react-icons/md";
import { FaPhone } from "react-icons/fa";
import { MdOutlineAttachEmail } from "react-icons/md";
import { MdLocationPin } from "react-icons/md";
import { FaInstagram, FaFacebook, FaTwitter, FaLinkedin } from "react-icons/fa";

function Footer() {
  const links = [
    { href: "https://instagram.com/", label: "Instagram", Icon: FaInstagram },
    { href: "https://facebook.com/", label: "Facebook", Icon: FaFacebook },
    { href: "https://twitter.com/", label: "Twitter", Icon: FaTwitter },
    { href: "https://linkedin.com/", label: "LinkedIn", Icon: FaLinkedin },
  ];

  return (
    <div className=" h-full shadow-[0_-2px_6px_-1px_#3a6448] grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 bg-gradient-to-r from-[#3a6448] to-[#48a875] px-5">
      <div className="flex-1/4 p-5">
        <img src="/logo2.png" className=" h-10 w-25 md:h-15 md:w-40 m-2  p-2" />
        <div className="flex flex-cols-2 ">
          <PiStudentBold className="  m-4 bg-[#ef5924] rounded-xl w-12 text-sm text-white h-12 font-xs lg:font-lg" />
          <span className="  text-2xl text-white  py-2 flex items-center justify-center">
            International Students
          </span>
        </div>
        <p className="text-white text-sm w-full m-5">
          Votre porte d'entrée vers l'excellence académique en Algérie.
          Découvrez des opportunités éducatives exceptionnelles dans un
          environnement culturel riche
        </p>
        <h1 className="text-white font-bold px-5">Newsletter</h1>
        <div className="flex  ">
          <input
            type="text"
            placeholder="Votre email..."
            className=" m-5 border border-gray-300 rounded-lg px-4 py-2 w-3/4 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <button className=" hover:cursor-pointer flex items-center gap-2 px-4 my-5 bg-[#ef5924]  text-white rounded-lg hover:bg-[#d65120] transition">
            <MdOutlineMail />
          </button>
        </div>
      </div>
      <div className="flex-1/4 p-5 hidden lg:block">
        <h1 className="text-white text-lg font-bold mt-25 mx-10  px-5">
          Liens Rapides
        </h1>
        <div className="grid grid-cols-1 px-5 mx-10">
          <a
            href="#home"
            className="text-white py-2  hover:underline transition-all duration-300  hover:pl-4"
          >
            Procédures d'inscription
          </a>
          <a
            href="#about"
            className="text-white py-2 hover:underline transition-all duration-300  hover:pl-4"
          >
            Catalogue des formations
          </a>
          <a
            href="#services"
            className="text-white py-2 hover:underline transition-all duration-300  hover:pl-4"
          >
            Vie étudiante
          </a>
          <a
            href="#contact"
            className="text-white py-2 hover:underline transition-all duration-300  hover:pl-4"
          >
            Bourses disponibles
          </a>
        </div>
      </div>
      <div className="flex-1/4">
        <h1 className="text-white text-lg font-bold mt-5 md:mt-25 mx-5 pt-5 ">
          Contact et Adresses
        </h1>
        <div className="grid grid-cols-1 px-5 pb-10">
          <a href="#home" className="text-white py-2   ">
            Ministère de l'Enseignement Supérieur et de la recherche
            scientifique
          </a>
          <a href="#about" className=" flex items-center text-white pb-3">
            <MdLocationPin className="mr-3 w-8 h-8 text-[#ef5924]" /> 11, Chemin
            Doudou Mokhtar, Ben Aknoun – Alger – Algérie
          </a>
          <a href="#services" className=" flex  items-centers text-white pb-3">
            <FaPhone className="mr-3 w-5 h-5 text-[#ef5924]" /> +213 (0)
            23-23-80-77
          </a>

          <a href="#services" className=" flex  items-center text-white pb-3">
            <MdOutlineAttachEmail className="text-[#ef5924] mr-3  w-5 h-5" />
            studyinalgeria@mesrs.dz
          </a>
        </div>
      </div>
      <div className=" flex-1/4  hidden xl:block">
        <h1 className="text-white text-lg font-bold mt-25 mb-5 mx-5 pt-5 ">
          Suivez nous :
        </h1>
        <div className="flex flex-col text-white">
          {links.map(({ href, label, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center  w-fit  px-3 py-2   "
              aria-label={label}
              title={label}
            >
              <Icon className="text-base mr-2 text-[#ef5924]" />
              <span className="hidden sm:inline">{label}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Footer;
