import { useEffect, useState } from "react";

type CustomTabsData = {
  label: string;
  /** React Component */
  content: any;
}[];

export type CustomTabsProps = {
  tabsData: CustomTabsData;
  tabIndex?: number;
  onTabIndexChange?: (tabIndex: number) => void;
};

export function CustomTabs({ tabsData, tabIndex, onTabIndexChange }: CustomTabsProps) {
  const [activeTabIndex, setActiveTabIndex] = useState(tabIndex ?? 0);

  useEffect(() => {
    setActiveTabIndex(tabIndex ?? 0);
  }, [tabIndex]);

  function handleTabChange(index: number) {
    setActiveTabIndex(index);
    onTabIndexChange?.(index);
  }

  return (
    <div>
      <div className="flex border-b">
        {/* Loop through tab data and render button for each. */}
        {tabsData.map((tab, idx) => {
          return (
            <button
              key={idx}
              className={`border-b px-2 py-2 text-sm transition-colors duration-300 sm:px-4 sm:text-lg ${
                idx === activeTabIndex ? "border-teal-500 text-greenDK" : "border-transparent hover:border-gray-200"
              }`}
              // Change the active tab on click.
              onClick={() => handleTabChange(idx)}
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
