type HeaderProps = {
  activeTab: string;
  setActiveTab: (tab: string) => void;
};

export default function Header({ activeTab, setActiveTab }: HeaderProps) {
  return (
    <header className="flex gap-4 bg-gray-800 p-4 text-white">
        <div className="flex-1 text-lg font-bold font-poppy">Daily Calendar</div>
      <button
        type="button"
        onClick={() => setActiveTab("daily")}
        className={`px-3 py-1 rounded transition ${
          activeTab === "daily"
            ? "bg-orange-600 text-white"
            : "bg-gray-700 hover:bg-gray-600"
        }`}
      >
        Daily
      </button>

      <button
        type="button"
        onClick={() => setActiveTab("weekly")}
        className={`px-3 py-1 rounded transition ${
          activeTab === "weekly"
            ? "bg-orange-600 text-white"
            : "bg-gray-700 hover:bg-gray-600"
        }`}
      >
        Weekly
      </button>

      <button
        type="button"
        onClick={() => setActiveTab("monthly")}
        className={`px-3 py-1 rounded transition ${
          activeTab === "monthly"
            ? "bg-orange-600 text-white"
            : "bg-gray-700 hover:bg-gray-600"
        }`}
      >
        Monthly
      </button>
    </header>
  );
}
