import React, { useState, useEffect, useMemo } from "react";
import PropTypes from "prop-types";
import { useTranslation } from "react-i18next";

const CustomDatePicker = ({
  value,
  onChange,
  placeholder,
  isInvalid,
  classInputField,
  minAge,
  maxAge,
  fromYear,
  toYear,
  errorText,
}) => {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();



  const { startYear, endYear } = useMemo(() => {
    if (fromYear || toYear) {
      return {
        startYear: fromYear ?? currentYear - 100,
        endYear: toYear ?? currentYear,
      };
    }

    return {
      startYear: currentYear - (maxAge ?? 100),
      endYear: currentYear - (minAge ?? 0),
    };
  }, [fromYear, toYear, minAge, maxAge, currentYear]);

  const getYearOptions = () => {
    const years = [];
    for (let year = endYear; year >= startYear; year--) {
      years.push(year);
    }
    return years;
  };

  const yearOptions = getYearOptions();



  const getInitialYear = () => {
    if (value) {
      return new Date(value).getFullYear();
    }
    return endYear;
  };

  const [selectedDate, setSelectedDate] = useState(null);
  const [displayMonth, setDisplayMonth] = useState(
    value ? new Date(value).getMonth() : new Date().getMonth()
  );
  const [displayYear, setDisplayYear] = useState(getInitialYear());
  const [isOpen, setIsOpen] = useState(false);

  const monthNames = t("calendar.months", { returnObjects: true });
  const dayNames = t("calendar.days", { returnObjects: true });


  useEffect(() => {
    if (!value) return;

    const date = new Date(value);
    const year = date.getFullYear();

    const clampedYear = Math.min(Math.max(year, startYear), endYear);

    setSelectedDate(date);
    setDisplayMonth(date.getMonth());
    setDisplayYear(clampedYear);
  }, [value, startYear, endYear]);



  const getDaysInMonth = (month, year) =>
    new Date(year, month + 1, 0).getDate();

  const getFirstDayOfMonth = (month, year) =>
    new Date(year, month, 1).getDay();

  const generateCalendarDays = () => {
    const daysInMonth = getDaysInMonth(displayMonth, displayYear);
    const firstDay = getFirstDayOfMonth(displayMonth, displayYear);
    const daysInPrevMonth = getDaysInMonth(displayMonth - 1, displayYear);

    const days = [];

    // Previous month days
    for (let i = firstDay - 1; i >= 0; i--) {
      days.push({
        day: daysInPrevMonth - i,
        isCurrentMonth: false,
        date: new Date(displayYear, displayMonth - 1, daysInPrevMonth - i),
      });
    }

    // Current month days
    for (let day = 1; day <= daysInMonth; day++) {
      days.push({
        day,
        isCurrentMonth: true,
        date: new Date(displayYear, displayMonth, day),
      });
    }

    // Next month days (fill grid to 42 cells)
    while (days.length < 42) {
      const day = days.length - (firstDay + daysInMonth) + 1;
      days.push({
        day,
        isCurrentMonth: false,
        date: new Date(displayYear, displayMonth + 1, day),
      });
    }

    return days;
  };



  const calendarDays = generateCalendarDays();


  const handleDateSelect = (date) => {
    setSelectedDate(date);

    const formatted = `${date.getFullYear()}-${String(
      date.getMonth() + 1
    ).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;

    onChange(formatted);
    setIsOpen(false);
  };

  const isDateSelected = (date) =>
    selectedDate &&
    selectedDate.getDate() === date.getDate() &&
    selectedDate.getMonth() === date.getMonth() &&
    selectedDate.getFullYear() === date.getFullYear();

  const formatDisplayValue = (date) => {
    if (!date) return "";
    return `${String(date.getMonth() + 1).padStart(2, "0")}/${String(
      date.getDate()
    ).padStart(2, "0")}/${date.getFullYear()}`;
  };



  return (
    <div className="relative w-full rounded-4xl">
      {/* Input */}
      <div
        className={`min-h-[2.5rem] bg-input border border-border rounded-4xl flex items-center justify-between px-3 py-2 cursor-pointer transition-all duration-300 ${classInputField} ${isInvalid ? "border-red-500" : "hover:border-gray-400"
          }`}
        onClick={() => setIsOpen(!isOpen)}
      >
        <span
          className={`text-base ${selectedDate
              ? "text-gray-to-white-900"
              : "text-gray-to-white-300"
            }`}
        >
          {formatDisplayValue(selectedDate) ||
            placeholder ||
            "mm/dd/yyyy"}
        </span>

        <svg
          className="w-4 h-4 text-gray-400"
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path
            fillRule="evenodd"
            d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z"
            clipRule="evenodd"
          />
        </svg>
      </div>

      {/* Popup */}
      {isOpen && (
        <div className="absolute top-full left-0 z-50 mt-2 bg-input rounded-lg shadow-lg border border-border p-4 w-80">
          {/* Month / Year selectors */}
          <div className="flex gap-2 mb-4">
            <select
              value={displayMonth}
              onChange={(e) =>
                setDisplayMonth(parseInt(e.target.value))
              }
              className="flex-1 px-3 py-2 border border-border rounded-md"
            >
              {monthNames.map((month, index) => (
                <option  style={{ background: 'var(--color-input)' }} key={index} value={index}>
                  {month}
                </option>
              ))}
            </select>

            <select
              value={displayYear}
              onChange={(e) =>
                setDisplayYear(parseInt(e.target.value))
              }
              className="flex-1 px-3 py-2 border border-border rounded-md"
            >
              {yearOptions.map((year) => (
                <option style={{ background: 'var(--color-input)' }} key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
          </div>

          {/* Calendar grid */}
          <div className="grid grid-cols-7 gap-1">
            {dayNames.map((day) => (
              <div
                key={day}
                className="h-8 flex items-center justify-center text-sm font-medium text-gray-500"
              >
                {day}
              </div>
            ))}

            {calendarDays?.map((dayObj, index) => {
              const isSelected = isDateSelected(dayObj.date);

              return (
                <button
                  key={index}
                  type="button"
                  onClick={() => handleDateSelect(dayObj.date)}
                  className={`h-8 flex items-center justify-center text-sm rounded-md ${isSelected
                      ? "bg-blue-500 text-white"
                      : dayObj.isCurrentMonth
                        ? "hover:bg-state-hover"
                        : "text-gray-400"
                    }`}
                >
                  {dayObj.day}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Error */}
      {errorText && (
        <p className="text-red-500 text-xs mt-1">
          {errorText}
        </p>
      )}
    </div>
  );
};

CustomDatePicker.propTypes = {
  value: PropTypes.string,
  onChange: PropTypes.func.isRequired,
  placeholder: PropTypes.string,
  isInvalid: PropTypes.bool,
  classInputField: PropTypes.string,
  minAge: PropTypes.number,
  maxAge: PropTypes.number,
  fromYear: PropTypes.number,
  toYear: PropTypes.number,
  errorText: PropTypes.string,
};

CustomDatePicker.defaultProps = {
  minAge: 18,
  maxAge: 100,
  placeholder: "Select date",
  isInvalid: false,
  classInputField: "",
  errorText: "",
};

export default CustomDatePicker;
