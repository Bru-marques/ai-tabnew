"use client";

import { useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";

const ReactConfetti = dynamic(() => import("react-confetti"), { ssr: false });

const subscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export default function Confetti() {
  const isClient = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot,
  );
  const [finished, setFinished] = useState(false);

  if (!isClient || finished) {
    return null;
  }

  return (
    <ReactConfetti
      className="confetti"
      width={window.innerWidth}
      height={window.innerHeight}
      recycle={false}
      numberOfPieces={320}
      gravity={0.25}
      onConfettiComplete={() => setFinished(true)}
    />
  );
}
