"use client";

import { FC } from "react";

type SearchBarProps = {
  location?: string;
  dateLabel?: string;
  guestsLabel?: string;
};

const EventSearchBar: FC<SearchBarProps> = ({
  location = "London, UK",
  dateLabel = "Anytime",
  guestsLabel = "10–20 Guests",
}) => {
  return (
    <div className="w-full flex justify-center">
      <div
        className="
          flex items-center gap-3 md:gap-6
          rounded-lg bg-white
          px-2 sm:px-6 py-1.5
          box-shadow
          max-w-3xl w-full
        "
      >
        <button className="font-semibold text-xs md:text-sm">
          {location}
        </button>

        <div className="h-2 md:h-5 w-px bg-[#DFDFDF]" />

        <button className="font-semibold text-xs md:text-sm">
          {dateLabel}
        </button>

        <div className="h-2 md:h-5 w-px bg-[#DFDFDF]" />

        <div className="flex items-center justify-between flex-1 gap-4">
          <button className="font-semibold text-xs md:text-sm">
            {guestsLabel}
          </button>

          <button
            className="
              flex items-center justify-center
              h-8 w-8 md:w-10 md:h-10
              rounded-[10px]
              bg-[#FF5037]
              
              flex-shrink-0
              transition-transform duration-150 hover:scale-105
            "
            aria-label="Search"
          >
            <img src="/assets/images/navbar/Search.png" alt="" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default EventSearchBar;
