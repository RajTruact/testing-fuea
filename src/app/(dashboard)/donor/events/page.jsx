import React from "react";
import EventTime from "./event-time/page";
import ViewEvents from "./view-events/page";
import EventHeader from "./event-time/eventheader";

const page = () => {
  return (
    <div className="">
      <div className="">
        <EventHeader/>
      </div>
      <div className="mb-5">
        <EventTime />
      </div>
      <div>
        <ViewEvents />
      </div>
    </div>
  );
};

export default page;
