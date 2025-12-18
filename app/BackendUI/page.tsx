"use client";

import { useRouter } from "next/navigation";
import Music from "./components/Music";
import TopBar from "./components/TopBar";
import BottomBar from "./components/BottomBar";
import Camera from "./components/Camera";
import Action from "./components/Action";
import Call from "./components/Call";
import { useCall } from "@/context/CallContext";
import GestureCameraWithBox from "../components/GestureCameraWithBox";

export default function Dashboard() {
  const router = useRouter();
  const { mode } = useCall(); // <- Access global mode

  return (
    <main className="overflow-hidden h-screen bg-[#0A0A26] text-white p-4">
      <TopBar />

      <div className="w-full flex gap-2 h-[60vh] mb-2">
        <div className="w-3/4 bg-[#43485641] rounded-3xl flex items-center justify-center">
          <div className="scale-[0.60]">
            <GestureCameraWithBox/>
          </div>
        </div>
        <Action />
      </div>

      {/* CONDITIONAL SECTION */}
      <div className="w-full h-[26vh] rounded-3xl bg-[#43485641]">
        {mode === "music" ? (
          <Music />
        ) : (
          <Call />
        )}
      </div>
    </main>
  );
}
