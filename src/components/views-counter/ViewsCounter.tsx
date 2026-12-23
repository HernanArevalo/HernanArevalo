"use client";

import { useEffect, useState } from "react";
import { FaEye } from "react-icons/fa";
import { Courier_Prime } from "next/font/google";
import { getViews, updateViews } from "@/utils/getViews";

const fontCourier = Courier_Prime({ weight: ["400"], subsets: ["latin"] });

export const ViewsCounter = () => {
  const [views, setViews] = useState<number>(0);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    if ((window as any).__VIEW_ALREADY_COUNTED__) return;

    (window as any).__VIEW_ALREADY_COUNTED__ = true;

    const handleViews = async () => {
      try {
        // En desarrollo solo se lee, para no inflar el contador real
        if (process.env.NODE_ENV === "production") await updateViews();
        setViews(await getViews());
        setIsReady(true);
      } catch {
        // Si Firestore no responde, el contador queda oculto
      }
    };

    handleViews();
  }, []);

  return (
    <div className="flex justify-end md:max-w-screen-lg xl:max-w-screen-xl items-center w-full mx-auto px-3">
      <div
        className={`flex flex-row justify-center gap-1 px-1 items-center border-gray-600 text-gray-200 border-2 rounded-md w-fit transition-opacity duration-300
          ${isReady ? "opacity-100" : "opacity-0"}
        `}
      >
        <FaEye />
        <span className={fontCourier.className + "m-auto"}>
          {(views).toLocaleString("es-AR")}
        </span>
      </div>
    </div>
  );
};
