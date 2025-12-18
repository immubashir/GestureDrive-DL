"use client";

import { useRouter } from "next/navigation";
import Music from "./components/Music";
import Map from "./components/Map";
import TopBar from "./components/TopBar";
import BottomBar from "./components/BottomBar";

export default function BackendUI() {
  const router = useRouter();

  return (
    <main className="min-h-screen bg-[#0A0A26] text-white p-4">
      <TopBar/>
      <div className="w-full flex gap-2 h-[75vh] mb-2">
        <Map/>
        <Music/>
      </div>
      <div className="w-full h-[11vh]">
        <BottomBar/>
      </div>
    </main>
  );
}
