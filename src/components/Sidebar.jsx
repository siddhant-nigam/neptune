import React from "react";

import homeIcon from "../assets/home.png";
import documentsIcon from "../assets/documents.png";
import chatIcon from "../assets/chat.png";
import helpIcon from "../assets/help.png";
import settingsIcon from "../assets/settings.png";
import phoneIcon from "../assets/phone.png";
import neptuneLogo from "../assets/neptune.svg";
import profilePhoto from "../assets/profile.png";

const menuItems = [
  { label: "Home", icon: homeIcon },
  { label: "Documents", icon: documentsIcon, active: true },
  { label: "Chat with Neptune", icon: chatIcon },
  { label: "Help", icon: helpIcon },
  { label: "Settings", icon: settingsIcon },
];

function NavItem({ label, icon, active }) {
  return (
    <div
      className={`flex items-center gap-3 px-4 py-2 rounded-md cursor-pointer text-sm
        ${
          active
            ? "bg-green-200 text-green-900"
            : "text-gray-600 hover:bg-gray-100"
        }`}
    >
      <img src={icon} alt={label} className="w-5 h-5" />
      <span>{label}</span>
    </div>
  );
}

function Sidebar() {
  return (
    <div className="w-80 min-h-screen bg-white flex flex-col">
      <div className="px-6 py-6">
        <img src={neptuneLogo} alt="Neptune" className="h-8 object-contain" />
      </div>

      {/* User Card */}
      <div className="mx-4 mb-6 border rounded-lg p-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img
            src={profilePhoto}
            alt="Profile"
            className="w-10 h-10 object-cover"
          />
          <div>
            <p className="text-sm font-medium">Jessica Thompson</p>
            <p className="text-xs text-gray-500">Primary User</p>
          </div>
        </div>
        <span className="text-gray-400">⌄</span>
      </div>

      {/* Navigation */}
      <nav className="px-4 space-y-1">
        {menuItems.map((item) => (
          <NavItem key={item.label} {...item} />
        ))}
      </nav>

      {/* Footer Help */}
      <div className="mt-auto px-6 pb-6">
        <div className="flex flex-col gap-3">
          {/* Icon */}
          <img src={phoneIcon} alt="Help" className="w-7 h-7" />

          {/* Text */}
          <div>
            <h1 className="text-sm font-semibold text-gray-900">
              Having trouble?
            </h1>
            <p className="text-xs text-gray-500 leading-relaxed mt-1">
              Feel free to contact us and we will always help you through the
              process.
            </p>
          </div>

          {/* Button */}
          <button className="mt-2 w-fit bg-[#143C46] text-white text-xs px-4 py-2 rounded-md">
            Contact us
          </button>
        </div>
      </div>
    </div>
  );
}

export default Sidebar;
