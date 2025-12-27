import { useState, useRef } from 'react'
import { DateRange } from 'react-date-range'
import { format } from 'date-fns'
import 'react-date-range/dist/styles.css'
import 'react-date-range/dist/theme/default.css'
import { IoIosArrowDown } from 'react-icons/io'
import { useClickOutside } from '../../hooks/useClickOutside'

const DateRangePicker = ({ range, onChange }) => {
    const [show, setShow] = useState(false)
    const wrapperRef = useRef(null)

    useClickOutside(wrapperRef, () => setShow(false))

    const handleChange = (item) => {
        onChange(item.selection)
    }

    return (
        <div className="date-picker" ref={wrapperRef}>
            <button
                onClick={() => setShow((prev) => !prev)}
                className={`date-picker__btn ${show ? 'active' : ''}`}
            >
                <span>{`${format(range.startDate, 'MMM d')} - ${format(
                    range.endDate,
                    'MMM d',
                )}`}</span>
                <IoIosArrowDown />
            </button>

            {show && (
                <div className="date-picker__popup">
                    <DateRange
                        ranges={[range]}
                        onChange={handleChange}
                        moveRangeOnFirstSelection={false}
                        rangeColors={['#141416']}
                    />
                </div>
            )}
        </div>
    )
}

export default DateRangePicker
