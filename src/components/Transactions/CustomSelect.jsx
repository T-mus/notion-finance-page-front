import { useState, useRef } from 'react'
import { IoIosArrowDown } from 'react-icons/io'
import { motion, AnimatePresence } from 'framer-motion'
import { useClickOutside } from '../../hooks/useClickOutside'

export default function CustomSelect({
    value,
    onChange,
    options,
    placeholder = 'Select...',
}) {
    const [isOpen, setIsOpen] = useState(false)
    const ref = useRef(null)

    useClickOutside(ref, () => setIsOpen(false))

    const selectedOption = options.find((opt) => opt.value === value)

    return (
        <div className="type-selector" ref={ref}>
            <button
                className={`type-selector__trigger ${isOpen ? 'active' : ''}`}
                onClick={() => setIsOpen(!isOpen)}
            >
                <span>{selectedOption ? selectedOption.label : placeholder}</span>
                <IoIosArrowDown className="arrow" />
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        className="type-selector__dropdown"
                        initial={{ opacity: 0, y: -5, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -5, scale: 0.95 }}
                        transition={{ duration: 0.15 }}
                    >
                        {options.map((option) => (
                            <div
                                key={option.value}
                                className={`type-selector__item ${
                                    value === option.value ? 'selected' : ''
                                }`}
                                onClick={() => {
                                    onChange(option.value)
                                    setIsOpen(false)
                                }}
                            >
                                {option.label}
                            </div>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}
