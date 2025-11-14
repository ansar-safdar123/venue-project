import { useState } from "react";

interface SearchFormData {
  location: string;
  date: string;
  guests: string;
}
const openWhereData = [
  "London",
  "Manchester",
  "Birmingham",
  "Liverpool",
  "Glasgow",
];
const guestData = [
  "1–5 Guests",
  "5–10 Guests",
  "10–20 Guests",
  "20–50 Guests",
  "50–100 Guests",
];

const whenData = [
  "Today",
  "Tomorrow",
  "This Weekend",
  "Next Week",
  "Choose Custom Date",
];

export const SearchBar: React.FC<{ isSticky: boolean }> = ({ isSticky }) => {
  const [activeTab, setActiveTab] = useState<"venue" | "vendors">("venue");
  const [formData, setFormData] = useState<SearchFormData>({
    location: "Dubai, UAE",
    date: "Anytime",
    guests: "10-20",
  });
  const [openWhen, setOpenWhen] = useState(false);
  const [openWhere, setOpenWhere] = useState(false);
  const [openGuests, setOpenGuests] = useState(false);

  const handleInputChange = (field: keyof SearchFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };
  const openWhereHandler = () => {
    setOpenWhere(!openWhere);
    setOpenGuests(false);
    setOpenWhen(false);
  };
  const openWhenHandler = () => {
    setOpenGuests(false);
    setOpenWhere(false);
    setOpenWhen(!openWhen);
  };
  const openGuestHandler = () => {
    setOpenGuests(!openGuests);
    setOpenWhen(false);
    setOpenWhere(false);
  };

  return (
    <>
      {/* Tab Switcher - Desktop */}
      {!isSticky && (
        <div className=" hidden lg:flex justify-center gap-2 ">
          <div className="flex items-center gap-2 p-3 rounded-[10px] shadow-lg -mb-4 bg-white w-fit ">
            <button
              onClick={() => setActiveTab("venue")}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-semibold text-xs md:text-sm transition-all ${
                activeTab === "venue" ? "bg-[#FF5037] text-white" : " "
              }`}
            >
              {/* <img src="/assets/images/heroSection/venue.png" alt="" /> */}

              <svg
                width="22"
                height="22"
                viewBox="0 0 22 22"
                fill={activeTab === "venue" ? "none":"black"}
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M5 11H3C2.46957 11 1.96086 11.2107 1.58579 11.5858C1.21071 11.9609 1 12.4696 1 13V19C1 19.5304 1.21071 20.0391 1.58579 20.4142C1.96086 20.7893 2.46957 21 3 21H5"
                  stroke="white"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M5 21V3C5 2.46957 5.21071 1.96086 5.58579 1.58579C5.96086 1.21071 6.46957 1 7 1H15C15.5304 1 16.0391 1.21071 16.4142 1.58579C16.7893 1.96086 17 2.46957 17 3V21H5Z"
                  stroke="white"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M17 8H19C19.5304 8 20.0391 8.21071 20.4142 8.58579C20.7893 8.96086 21 9.46957 21 10V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21H17"
                  stroke="white"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M7.66406 1H14.3307"
                  stroke="white"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M7.66406 7.67188H14.3307"
                  stroke="white"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M7.66406 14.3281H14.3307"
                  stroke="white"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M7.66406 21H14.3307"
                  stroke="white"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
              <span>Venue</span>
            </button>
            <button
              onClick={() => setActiveTab("vendors")}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-semibold text-xs md:text-sm transition-all ${
                activeTab === "vendors" ? "bg-[#FF5037] text-white" : " "
              }`}
            >
              <img src="/assets/images/heroSection/vender.png" alt="" />
              <span>Vendors</span>
            </button>
          </div>
        </div>
      )}
      <div
        className={`bg-white rounded-2xl shadow-lg transition-all duration-300  md:pt-6 ${
          isSticky
            ? "opacity-0 -translate-y-1 py-3 px-6"
            : "opacity-100 translate-y-0  py-4 px-6"
        }`}
      >
        <div className="flex flex-col md:flex-row  md:items-center gap-4">
          {/* Search Fields */}
          <div className="flex md:items-center flex-col md:flex-row  gap-4 md:flex-1">
            <div className="flex-1">
              <label className="block text-xs md:text-sm text-[#808080] mb-1 font-normal">
                Where
              </label>

              <div className="relative">
                {/* Trigger Button */}
                <button
                  type="button"
                  onClick={openWhereHandler}
                  className="
        w-full text-left px-3 pl-0 py-2 
        border-0 focus:outline-none 
        text-sm md:text-base font-medium 
        flex items-center justify-between
      "
                >
                  <span>{formData.location || "Select Location"}</span>

                  <img
                    src="/assets/images/navbar/downArrow.png"
                    alt="arrow"
                    className={`transition-transform duration-200 ${
                      openWhere ? "rotate-180" : "rotate-0"
                    }`}
                  />
                </button>

                {/* Dropdown Items */}
                {openWhere && (
                  <div className="absolute left-0 top-full mt-2 w-full bg-white rounded-xl shadow-lg border p-3 z-50">
                    <ul className="space-y-2 text-sm md:text-base font-medium">
                      {openWhereData.map((option) => (
                        <li
                          key={option}
                          onClick={() => {
                            handleInputChange("location", option);
                            setOpenWhere(false);
                          }}
                          className="py-1 px-2 rounded-lg hover:bg-gray-100 cursor-pointer"
                        >
                          {option}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>

            <div className="flex-1">
              <label className="block text-xs md:text-sm text-[#808080] mb-1 font-normal">
                When
              </label>

              <div className="relative">
                {/* BUTTON (Dropdown Trigger) */}
                <button
                  type="button"
                  onClick={openWhenHandler}
                  className="
        w-full text-left px-3 pl-0 py-2 
        border-0 focus:outline-none 
        text-sm md:text-base font-medium 
        flex items-center justify-between
      "
                >
                  <span>{formData.date || "Select Date"}</span>

                  <img
                    src="/assets/images/navbar/downArrow.png"
                    alt="arrow"
                    className={`transition-transform duration-200 ${
                      openWhen ? "rotate-180" : "rotate-0"
                    }`}
                  />
                </button>

                {/* DROPDOWN */}
                {openWhen && (
                  <div className="absolute left-0 top-full mt-2 w-full bg-white rounded-xl shadow-lg border  overflow-y-auto p-3 z-50">
                    <ul className="space-y-2 text-sm md:text-base font-medium">
                      {whenData.map((option) => (
                        <li
                          key={option}
                          onClick={() => {
                            handleInputChange("date", option);
                            setOpenWhen(false);
                          }}
                          className="py-1 px-2 rounded-lg hover:bg-gray-100 cursor-pointer"
                        >
                          {option}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>

            <div className="flex-1">
              <label className="block text-xs md:text-sm text-[#808080] mb-1 font-normal">
                Guests
              </label>

              <div className="relative">
                {/* TRIGGER BUTTON */}
                <button
                  type="button"
                  onClick={openGuestHandler}
                  className="
        w-full text-left px-3 pl-0 py-2 
        border-0 focus:outline-none 
        text-sm md:text-base font-medium 
        flex items-center justify-between
      "
                >
                  <span>{formData.guests || "Select Guests"}</span>

                  <img
                    src="/assets/images/navbar/downArrow.png"
                    alt="arrow"
                    className={`transition-transform duration-200 ${
                      openGuests ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {/* DROPDOWN */}
                {openGuests && (
                  <div className="absolute left-0 top-full mt-2 w-full bg-white rounded-xl shadow-lg border p-3 z-50">
                    <ul className="space-y-2 text-sm md:text-base font-medium">
                      {guestData.map((option) => (
                        <li
                          key={option}
                          onClick={() => {
                            handleInputChange("guests", option);
                            setOpenGuests(false);
                          }}
                          className="py-1 px-2 rounded-lg hover:bg-gray-100 cursor-pointer"
                        >
                          {option}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>

          <button className=" md:flex justify-center  mt-2 md:mt-0 bg-[#FF5037] hover:bg-orange-600 text-white font-medium px-8 py-3 rounded-lg flex items-center gap-2 transition-colors">
            <img src="/assets/images/navbar/Search.png" alt="" />
            <span>Search</span>
          </button>
        </div>
      </div>
    </>
  );
};
