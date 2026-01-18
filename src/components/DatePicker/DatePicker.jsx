import { useState, useEffect, useRef } from 'react'
import './DatePicker.css'

const monthNames = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
]

const dayNamesShort = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA']

export default function DatePicker({ 
  variant = 'input', // 'modal' | 'input'
  value = new Date(),
  onChange,
  placeholder = 'Select date',
  className = ''
}) {
  const today = new Date()
  const [isOpen, setIsOpen] = useState(false)
  const [pickerMode, setPickerMode] = useState('calendar') // 'calendar' | 'month' | 'year'
  const [calendarMonth, setCalendarMonth] = useState(new Date(value.getFullYear(), value.getMonth(), 1))
  const [selectedDate, setSelectedDate] = useState(value)
  const [yearRange, setYearRange] = useState({
    start: Math.floor(value.getFullYear() / 10) * 10,
    end: Math.floor(value.getFullYear() / 10) * 10 + 9
  })
  const datePickerRef = useRef(null)

  // Update selectedDate when value prop changes
  useEffect(() => {
    setSelectedDate(value)
    setCalendarMonth(new Date(value.getFullYear(), value.getMonth(), 1))
  }, [value])

  // Close datepicker when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (datePickerRef.current && !datePickerRef.current.contains(event.target)) {
        setIsOpen(false)
        setPickerMode('calendar')
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
      return () => {
        document.removeEventListener('mousedown', handleClickOutside)
      }
    }
  }, [isOpen])

  const getDaysInMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()
  }

  const getFirstDayOfMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay()
  }

  const navigateCalendarMonth = (direction) => {
    setCalendarMonth(new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() + direction, 1))
  }

  const navigateYearRange = (direction) => {
    setYearRange({
      start: yearRange.start + (direction * 10),
      end: yearRange.end + (direction * 10)
    })
  }

  const goToToday = () => {
    const todayDate = new Date()
    setCalendarMonth(new Date(todayDate.getFullYear(), todayDate.getMonth(), 1))
    setSelectedDate(todayDate)
    setPickerMode('calendar')
  }

  const handleDateSelect = (date) => {
    setSelectedDate(date)
    setCalendarMonth(new Date(date.getFullYear(), date.getMonth(), 1))
    onChange?.(date)
    // Close immediately for input variant, wait for Apply for modal variant
    if (variant === 'input') {
      setIsOpen(false)
      setPickerMode('calendar')
    }
  }

  const handleMonthSelect = (monthIndex) => {
    setCalendarMonth(new Date(calendarMonth.getFullYear(), monthIndex, 1))
    setPickerMode('calendar')
  }

  const handleYearSelect = (year) => {
    setCalendarMonth(new Date(year, calendarMonth.getMonth(), 1))
    setPickerMode('calendar')
  }

  const handleApply = () => {
    onChange?.(selectedDate)
    setIsOpen(false)
    setPickerMode('calendar')
  }

  const handleCancel = () => {
    setSelectedDate(value) // Reset to original value
    setIsOpen(false)
    setPickerMode('calendar')
  }

  const formatDateForInput = (date) => {
    if (!date) return ''
    const options = { year: 'numeric', month: 'long', day: 'numeric' }
    return date.toLocaleDateString('en-US', options)
  }

  const renderCalendarDays = () => {
    const daysInMonth = getDaysInMonth(calendarMonth)
    const firstDay = getFirstDayOfMonth(calendarMonth)
    const days = []
    
    // Previous month's days
    const prevMonth = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() - 1, 0)
    const daysInPrevMonth = prevMonth.getDate()
    
    for (let i = firstDay - 1; i >= 0; i--) {
      const date = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() - 1, daysInPrevMonth - i)
      days.push({
        date: date.getDate(),
        fullDate: date,
        isCurrentMonth: false,
        isToday: false,
        isSelected: date.toDateString() === selectedDate.toDateString()
      })
    }
    
    // Current month's days
    for (let i = 1; i <= daysInMonth; i++) {
      const date = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth(), i)
      const today = new Date()
      days.push({
        date: i,
        fullDate: date,
        isCurrentMonth: true,
        isToday: date.toDateString() === today.toDateString(),
        isSelected: date.toDateString() === selectedDate.toDateString()
      })
    }
    
    // Next month's days to fill the grid
    const remainingDays = 42 - days.length
    for (let i = 1; i <= remainingDays; i++) {
      const date = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() + 1, i)
      days.push({
        date: i,
        fullDate: date,
        isCurrentMonth: false,
        isToday: false,
        isSelected: date.toDateString() === selectedDate.toDateString()
      })
    }
    
    return days
  }

  const renderYearGrid = () => {
    const years = []
    for (let year = yearRange.start; year <= yearRange.end; year++) {
      years.push(year)
    }
    return years
  }

  const renderMonthGrid = () => {
    return monthNames.map((month, index) => ({
      name: month,
      index,
      isCurrentMonth: index === calendarMonth.getMonth()
    }))
  }

  const openDatePicker = () => {
    setIsOpen(true)
    setPickerMode('calendar')
    setCalendarMonth(new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1))
    setYearRange({
      start: Math.floor(selectedDate.getFullYear() / 10) * 10,
      end: Math.floor(selectedDate.getFullYear() / 10) * 10 + 9
    })
  }

  // Modal variant - just icon button
  if (variant === 'modal') {
    return (
      <>
        <button
          className={`datepicker-trigger-icon ${className}`}
          onClick={openDatePicker}
          type="button"
          aria-label="Open date picker"
        >
          <span className="material-symbols-outlined">calendar_month</span>
        </button>

        {isOpen && (
          <div className="datepicker-overlay" onClick={handleCancel}>
            <div className="datepicker-modal" ref={datePickerRef} onClick={(e) => e.stopPropagation()}>
              <div className="datepicker-header">
                <button className="datepicker-nav-button" onClick={() => {
                  if (pickerMode === 'year') {
                    navigateYearRange(-1)
                  } else {
                    navigateCalendarMonth(-1)
                  }
                }}>
                  <span className="material-symbols-outlined">chevron_left</span>
                </button>
                
                <div className="datepicker-title-group">
                  <button 
                    className="datepicker-month-title"
                    onClick={() => setPickerMode('month')}
                  >
                    {monthNames[calendarMonth.getMonth()]}
                  </button>
                  <button 
                    className="datepicker-year-title"
                    onClick={() => setPickerMode('year')}
                  >
                    {calendarMonth.getFullYear()}
                  </button>
                </div>
                
                <button className="datepicker-nav-button" onClick={() => {
                  if (pickerMode === 'year') {
                    navigateYearRange(1)
                  } else {
                    navigateCalendarMonth(1)
                  }
                }}>
                  <span className="material-symbols-outlined">chevron_right</span>
                </button>
                
                <button className="datepicker-close" onClick={handleCancel}>
                  <span className="material-symbols-outlined">close</span>
                </button>
              </div>

              {pickerMode === 'calendar' && (
                <div className="datepicker-calendar">
                  <div className="datepicker-weekdays">
                    {dayNamesShort.map((day) => (
                      <div key={day} className="datepicker-weekday">{day}</div>
                    ))}
                  </div>
                  <div className="datepicker-days">
                    {renderCalendarDays().map((day, index) => (
                      <button
                        key={index}
                        className={`datepicker-day ${!day.isCurrentMonth ? 'datepicker-day-other-month' : ''} ${day.isSelected ? 'datepicker-day-selected' : ''} ${day.isToday ? 'datepicker-day-today' : ''}`}
                        onClick={() => handleDateSelect(day.fullDate)}
                        disabled={!day.isCurrentMonth}
                      >
                        {day.date}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {pickerMode === 'month' && (
                <div className="datepicker-month-grid">
                  {renderMonthGrid().map((month) => (
                    <button
                      key={month.index}
                      className={`datepicker-month-item ${month.isCurrentMonth ? 'datepicker-month-item-active' : ''}`}
                      onClick={() => handleMonthSelect(month.index)}
                    >
                      {month.name.substring(0, 3)}
                    </button>
                  ))}
                </div>
              )}

              {pickerMode === 'year' && (
                <div className="datepicker-year-grid">
                  <div className="datepicker-year-range-header">
                    <button 
                      className="datepicker-year-nav"
                      onClick={() => navigateYearRange(-1)}
                    >
                      <span className="material-symbols-outlined">chevron_left</span>
                    </button>
                    <span className="datepicker-year-range">{yearRange.start} - {yearRange.end}</span>
                    <button 
                      className="datepicker-year-nav"
                      onClick={() => navigateYearRange(1)}
                    >
                      <span className="material-symbols-outlined">chevron_right</span>
                    </button>
                  </div>
                  <div className="datepicker-year-grid-content">
                    {renderYearGrid().map((year) => (
                      <button
                        key={year}
                        className={`datepicker-year-item ${year === calendarMonth.getFullYear() ? 'datepicker-year-item-active' : ''} ${year === today.getFullYear() ? 'datepicker-year-item-today' : ''}`}
                        onClick={() => handleYearSelect(year)}
                      >
                        {year}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="datepicker-footer">
                <button className="datepicker-button datepicker-button-secondary" onClick={goToToday}>
                  Go to Today
                </button>
                <div className="datepicker-actions">
                  <button className="datepicker-button datepicker-button-secondary" onClick={handleCancel}>
                    Cancel
                  </button>
                  <button className="datepicker-button datepicker-button-primary" onClick={handleApply}>
                    Apply
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </>
    )
  }

  // Input variant - input field with dropdown
  return (
    <div className={`datepicker-input-wrapper ${className}`} ref={datePickerRef}>
      <div className="datepicker-input-container">
        <input
          type="text"
          className="datepicker-input"
          value={formatDateForInput(selectedDate)}
          placeholder={placeholder}
          readOnly
          onClick={openDatePicker}
        />
        <button
          className="datepicker-input-icon"
          onClick={openDatePicker}
          type="button"
          aria-label="Open date picker"
        >
          <span className="material-symbols-outlined">calendar_month</span>
        </button>
      </div>

      {isOpen && (
        <div className="datepicker-dropdown">
          <div className="datepicker-dropdown-header">
            <button className="datepicker-nav-button" onClick={() => {
              if (pickerMode === 'year') {
                navigateYearRange(-1)
              } else {
                navigateCalendarMonth(-1)
              }
            }}>
              <span className="material-symbols-outlined">chevron_left</span>
            </button>
            
            <div className="datepicker-title-group">
              <button 
                className="datepicker-month-title"
                onClick={() => setPickerMode('month')}
              >
                {monthNames[calendarMonth.getMonth()]}
              </button>
              <button 
                className="datepicker-year-title"
                onClick={() => setPickerMode('year')}
              >
                {calendarMonth.getFullYear()}
              </button>
            </div>
            
            <button className="datepicker-nav-button" onClick={() => {
              if (pickerMode === 'year') {
                navigateYearRange(1)
              } else {
                navigateCalendarMonth(1)
              }
            }}>
              <span className="material-symbols-outlined">chevron_right</span>
            </button>
          </div>

          {pickerMode === 'calendar' && (
            <div className="datepicker-calendar">
              <div className="datepicker-weekdays">
                {dayNamesShort.map((day) => (
                  <div key={day} className="datepicker-weekday">{day}</div>
                ))}
              </div>
              <div className="datepicker-days">
                {renderCalendarDays().map((day, index) => (
                  <button
                    key={index}
                    className={`datepicker-day ${!day.isCurrentMonth ? 'datepicker-day-other-month' : ''} ${day.isSelected ? 'datepicker-day-selected' : ''} ${day.isToday ? 'datepicker-day-today' : ''}`}
                    onClick={() => handleDateSelect(day.fullDate)}
                    disabled={!day.isCurrentMonth}
                  >
                    {day.date}
                  </button>
                ))}
              </div>
            </div>
          )}

          {pickerMode === 'month' && (
            <div className="datepicker-month-grid">
              {renderMonthGrid().map((month) => (
                <button
                  key={month.index}
                  className={`datepicker-month-item ${month.isCurrentMonth ? 'datepicker-month-item-active' : ''}`}
                  onClick={() => handleMonthSelect(month.index)}
                >
                  {month.name.substring(0, 3)}
                </button>
              ))}
            </div>
          )}

          {pickerMode === 'year' && (
            <div className="datepicker-year-grid">
              <div className="datepicker-year-range-header">
                <button 
                  className="datepicker-year-nav"
                  onClick={() => navigateYearRange(-1)}
                >
                  <span className="material-symbols-outlined">chevron_left</span>
                </button>
                <span className="datepicker-year-range">{yearRange.start} - {yearRange.end}</span>
                <button 
                  className="datepicker-year-nav"
                  onClick={() => navigateYearRange(1)}
                >
                  <span className="material-symbols-outlined">chevron_right</span>
                </button>
              </div>
              <div className="datepicker-year-grid-content">
                {renderYearGrid().map((year) => (
                  <button
                    key={year}
                    className={`datepicker-year-item ${year === calendarMonth.getFullYear() ? 'datepicker-year-item-active' : ''} ${year === today.getFullYear() ? 'datepicker-year-item-today' : ''}`}
                    onClick={() => handleYearSelect(year)}
                  >
                    {year}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="datepicker-dropdown-footer">
            <button className="datepicker-button datepicker-button-secondary" onClick={goToToday}>
              Today
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
