"use client";
import { useState } from "react";

export default function PricingSection() {
  const categories = ["Portfolio", "E-Commerce", "Management System"];
  const [activeTab, setActiveTab] = useState("Portfolio");

  // Pricing Data
  const pricingData = {
    "Portfolio": [
      { title: "Basic", price: "₹4,999", features: ["3 Pages", "Responsive Design", "Basic SEO", "Contact Form"] },
      { title: "Medium", price: "₹9,999", features: ["5–7 Pages", "Premium Design", "SEO + Analytics", "Blog Setup"] },
      { title: "Advance", price: "₹14,999", features: ["10+ Pages", "Animations", "CMS Panel", "Mega Contact Form"] }
    ],
    "E-Commerce": [
      { title: "Basic", price: "₹14,999", features: ["10 Products", "Cart System", "Payment Setup", "Admin Panel (Basic)"] },
      { title: "Medium", price: "₹29,999", features: ["50 Products", "Advanced Filters", "Premium UI", "Admin Dashboard"] },
      { title: "Advance", price: "₹49,999", features: ["Unlimited Products", "Advanced Dashboard", "Offers & Coupons", "Delivery System"] }
    ],
    "Management System": [
      { title: "Basic", price: "₹24,999", features: ["Login + CRUD", "User Roles", "Basic Dashboard", "Analytics"] },
      { title: "Medium", price: "₹39,999", features: ["Advanced Dashboard", "Export Data", "Role Management", "Email Automation"] },
      { title: "Advance", price: "₹69,999", features: ["Complete Automation", "Multi-Admin", "Notifications System", "Full Analytics Suite"] }
    ]
  };

  return (
    <section className="w-full py-20 px-4 bg-[#1b1f24]">
      <div className="max-w-6xl mx-auto text-center">
        
        <h3 className="text-sm text-[#9A9A9A]">Pricing</h3>
        <h1 className="text-5xl font-extrabold mt-3 text-white">
          Hire Me
        </h1>

        {/* Category Toggle */}
        <div className="flex justify-center mt-10">
          <div className="bg-[#232b35] p-2 rounded-xl flex gap-2">
            {categories.map((item) => (
              <button
                key={item}
                onClick={() => setActiveTab(item)}
                className={`px-4 lg:px-6 py-1 lg:py-2 rounded-lg text-xs lg:text-sm font-medium transition-all
                  ${activeTab === item
                    ? "bg-white text-[#1b1f24]"
                    : "text-[#9A9A9A] hover:bg-[#2f3945]"
                  }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-14">
          {pricingData[activeTab].map((plan, i) => (
            <div
              key={i}
              className="bg-[#232b35] p-8 rounded-xl shadow-lg border border-[#2e3742] hover:border-white transition-all"
            >
              <h2 className="text-2xl font-bold text-white">{plan.title}</h2>
              <p className="text-4xl font-extrabold text-white mt-4">{plan.price}</p>

              <ul className="mt-6 space-y-3 text-[#9A9A9A] text-sm">
                {plan.features.map((f, idx) => (
                  <li key={idx} className="border-b border-[#333] pb-2">
                    {f}
                  </li>
                ))}
              </ul>

              {/* <button className="mt-6 w-full bg-white text-[#1b1f24] py-3 rounded-lg font-semibold transition-all hover:bg-[#dddddd]">
                Choose Plan
              </button> */}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
