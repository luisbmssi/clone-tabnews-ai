"use client";

import { useEffect, useState } from "react";
import Confetti from "react-confetti";

export default function ConfettiEffect() {
  const [windowSize, setWindowSize] = useState(null);
  const [isComplete, setIsComplete] = useState(false);

  // O tamanho da janela só existe no navegador, então é lido depois de montar.
  useEffect(() => {
    if (isComplete) {
      return;
    }

    function updateWindowSize() {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    }

    updateWindowSize();
    window.addEventListener("resize", updateWindowSize);
    return () => window.removeEventListener("resize", updateWindowSize);
  }, [isComplete]);

  // Ao terminar, remove o canvas de tela cheia e o listener de resize.
  if (!windowSize || isComplete) {
    return null;
  }

  // recycle={false}: dispara uma vez ao carregar e para quando os confetes caem.
  return (
    <Confetti
      width={windowSize.width}
      height={windowSize.height}
      recycle={false}
      numberOfPieces={400}
      onConfettiComplete={() => setIsComplete(true)}
      style={{ position: "fixed", inset: 0, pointerEvents: "none" }}
    />
  );
}
