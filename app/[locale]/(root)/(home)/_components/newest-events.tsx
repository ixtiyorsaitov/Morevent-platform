import EventCard, { EventCardSkeleton } from "@/components/shared/event-card";
import React from "react";

const NewestEvents = () => {
  return (
    <div className="mt-3 flex w-full items-center justify-center px-3">
      <div className="flex flex-col items-center justify-center">
        <div className="flex w-full items-center justify-start">
          Newest events
        </div>
        <div className="grid w-full grid-cols-2 space-y-3 gap-x-3 lg:grid-cols-3">
          <EventCard />
          <EventCard />
          <EventCard />
          <EventCard />
        </div>
      </div>
    </div>
  );
};

export default NewestEvents;
