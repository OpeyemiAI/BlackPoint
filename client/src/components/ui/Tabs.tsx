import React, { useState } from 'react';

interface Tab {
  label: string;
  content: React.ReactNode;
}

interface TabsProps {
  tabs: Tab[];
  initialActiveTab?: number;
  className?: string;
}

const Tabs: React.FC<TabsProps> = ({ tabs, initialActiveTab = 0, className = '' }) => {
  const [activeTab, setActiveTab] = useState(initialActiveTab);
  return (
    <div className={`flex flex-1 flex-col ${className}`}>
      <div className="flex border-b">
        {tabs.map((tab, index) => (
          <button
            key={tab.label}
            onClick={() => setActiveTab(index)}
            className={`flex-1 pt-2 text-start max-sm:text-sm ${activeTab === index ? 'border-b-2 border-primary text-primary' : 'border-b-2 border-border text-accent'} `}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <>{tabs[activeTab]?.content}</>
    </div>
  );
};

export default Tabs;
