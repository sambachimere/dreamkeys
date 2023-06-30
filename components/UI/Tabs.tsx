import { useState } from "react";

type TabsData = {
  label: string;
  /** React Component */
  content: any;
}[];

export type TabsProps = {
  tabsData: TabsData;
};

export function Tabs({ tabsData }: TabsProps) {
  const [activeTabIndex, setActiveTabIndex] = useState(0);

  return (
    <div>
      <div className="flex border-b">
        {/* Loop through tab data and render button for each. */}
        {tabsData.map((tab, idx) => {
          return (
            <button
              key={idx}
              className={`text-sm sm:text-lg py-2 px-2 sm:px-4 border-b transition-colors duration-300 ${
                idx === activeTabIndex ? "border-teal-500" : "border-transparent hover:border-gray-200"
              }`}
              // Change the active tab on click.
              onClick={() => setActiveTabIndex(idx)}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
      {/* Show active tab content. */}
      <div className="py-4">{tabsData[activeTabIndex].content}</div>
    </div>
  );
}
