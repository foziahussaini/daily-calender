"use client";

import { useState } from "react";
import Header from "./components/header";
import Daily from "./components/daily";
import Weekly from "./components/weekly";
import Monthly from "./components/monthly";
import StudentsList from "./students_list/page";

export default function HomePage() {
  const [activeTab, setActiveTab] = useState("daily");

  return (
    <div className="min-h-screen flex flex-col">
    <Header activeTab={activeTab} setActiveTab={setActiveTab} />
    <main className="p-8 w-full max-w-2xl mx-auto flex flex-col items-center justify-center">
       <StudentsList />

      <div className="w-full mt-6">
        {activeTab === "daily" && <Daily />}
        {activeTab === "weekly" && <Weekly />}
        {activeTab === "monthly" && <Monthly />}
      </div>
    </main>
    </div>
  );
}
