"use client";
import React, { useEffect } from "react";
import { RiLockPasswordFill } from "react-icons/ri";
import { FaUser } from "react-icons/fa";
import Link from "next/link";
import { MdEmail } from "react-icons/md";
import { FaRegUser } from "react-icons/fa";

import { userStore } from "@/store/userStore";
import { useRouter } from "next/navigation";

function page() {
  const { userData, setField, resetUser } = userStore();
  const router = useRouter();

  const handleSubmit = (e) => {
    e.preventDefault();
    router.push("/");
  };

  useEffect(() => {
    resetUser(); // clear Zustand state
    localStorage.removeItem("form-storage"); // clear persisted state
  }, [resetUser]);

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-gray-100 grid grid-cols-1 justify-items-center w-full h-screen  "
    >
      <div className="flex flex-col justify-center items-center mt-6 ">
        <img src="/logo1.png" className=" h-15 w-30  p-2" />
        <h6 className="text-gray-700 text-sm">
          Ministère de l'Enseignement Supérieur
        </h6>
        <h6 className="text-gray-700 text-sm">
          et de la Recherche Scientifique
        </h6>
      </div>
      <div className="flex flex-col my-6  bg-white w-120 p-10  rounded-2xl shadow-lg  ">
        <h2 className="text-md text-gray-700 mb-5 flex flex-col items-center">
          Créer votre compte:
        </h2>
        <label className="mb-3 text-sm font-medium text-gray-700">
          Nom et Prenom:
        </label>
        <div className="relative">
          <FaRegUser className="absolute left-3 top-3 h-4 w-4 text-muted-foreground text-gray-600" />

          <input
            type="text"
            onChange={(e) => setField("name", e.target.value)}
            placeholder="Entrez votre nom et votre prenom"
            className="placeholder-gray-400 placeholder-opacity-70  text-sm 
          w-full mb-4 px-10 h-10 border border-gray-300  bg-gray-100 rounded-md focus:outline-none focus:ring-2 focus:ring-[#3d975d]"
          />
        </div>

        <label className="mb-3 text-sm font-medium text-gray-700">
          Adresse Email:
        </label>
        <div className="relative">
          <MdEmail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground text-gray-600" />

          <input
            type="email"
            value={userData.email}
            onChange={(e) => setField("email", e.target.value)}
            placeholder="Entrez votre adresse email"
            className="placeholder-gray-400 placeholder-opacity-70  text-sm 
          w-full mb-4 px-10 h-10 border border-gray-300  bg-gray-100 rounded-md focus:outline-none focus:ring-2 focus:ring-[#3d975d]"
          />
        </div>

        <label className="mb-3 text-sm font-medium text-gray-700">
          Mot de passe:
        </label>
        <div className="relative">
          <RiLockPasswordFill className="absolute left-3 top-3 h-4 w-4 text-muted-foreground text-gray-600" />

          <input
            type="password"
            onChange={(e) => setField("password", e.target.value)}
            placeholder="Entrez votre Mot de passe"
            className="placeholder-gray-400 placeholder-opacity-70  text-sm placeholder-
          w-full mb-4 px-10  p-3 h-10 border border-gray-300  bg-gray-100 rounded-md focus:outline-none focus:ring-2 focus:ring-[#3d975d]"
          />
        </div>
        <label className="mb-3 text-sm font-medium text-gray-700">
          Confirmer votre mot de passe
        </label>
        <div className="relative">
          <RiLockPasswordFill className="absolute left-3 top-3 h-4 w-4 text-muted-foreground text-gray-600" />

          <input
            type="password"
            placeholder="Repetez votre Mot de passe"
            className="placeholder-gray-400 placeholder-opacity-70  text-sm placeholder-
          w-full mb-4 px-10  p-3 h-10 border border-gray-300  bg-gray-100 rounded-md focus:outline-none focus:ring-2 focus:ring-[#3d975d]"
          />
        </div>
        <button
          type="submit"
          className=" hover:cursor-pointer w-full h-10 rounded-md  my-5 bg-gradient-to-r from-[#306843] to-[#5acf91] "
        >
          S'inscrire
        </button>

        <Link href="/login" className="text-sm text-gray-700 mt-7">
          Vous avez deja un compte ?
          <span className="text-[#306843] font-bold mx-2">Connectez-vous</span>
        </Link>
      </div>

      <p className=" text-gray-700 text-sm">
        © 2025 Ministère de l'Enseignement Supérieur et de la Recherche
        Scientifique
      </p>
    </form>
  );
}

export default page;
