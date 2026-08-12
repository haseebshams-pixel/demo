import { Calendar, momentLocalizer } from "react-big-calendar";
import moment from "moment";
import "./style.scss";
import { useCallback } from "react";

const localizer = momentLocalizer(moment);

const MyCalendar = (props) => {
  const dayPropGetter = useCallback(
    (date) => ({
      ...(moment(date).day() === 2 && {
        style: {
          backgroundColor: "blue",
        },
      }),
      ...(moment(date).day() === 4 && {
        style: {
          backgroundColor: "darkgreen",
          color: "white",
        },
      }),
    }),
    []
  );
  return (
    <div>
      <Calendar
        localizer={localizer}
        events={[
          {
            id: 1,
            title: "Test",
            start: new Date(),
            end: new Date(),
            resource: "Most important meal of the day",
            // allDay: true,
          },
        ]}
        startAccessor="start"
        endAccessor="end"
        // dayPropGetter={dayPropGetter}
        style={{ height: 500 }}
      />
    </div>
  );
};

export default MyCalendar;
