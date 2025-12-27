export function getRangeDate(range) {
    const now = new Date()
    // Скидаємо час, щоб уникнути проблем з часовими поясами при розрахунках
    now.setHours(0, 0, 0, 0)

    let startDate
    let endDate

    switch (range) {
        case 'week': {
            // Поточний тиждень: Понеділок - Неділя
            const day = now.getDay() || 7 // 1 (Mon) ... 7 (Sun)
            startDate = new Date(now)
            startDate.setDate(now.getDate() - day + 1) // Понеділок

            endDate = new Date(startDate)
            endDate.setDate(startDate.getDate() + 6) // Неділя
            break
        }

        case 'month': {
            // Поточний місяць: 1 число - останнє число
            startDate = new Date(now.getFullYear(), now.getMonth(), 1)
            endDate = new Date(now.getFullYear(), now.getMonth() + 1, 0)
            break
        }

        case '3months': {
            // Останні 3 місяці (включаючи поточний)
            // Наприклад, якщо зараз Грудень: 1 Жовтня - 31 Грудня
            startDate = new Date(now.getFullYear(), now.getMonth() - 2, 1)
            endDate = new Date(now.getFullYear(), now.getMonth() + 1, 0)
            break
        }

        case '6months': {
            // Останні 6 місяців (включаючи поточний)
            startDate = new Date(now.getFullYear(), now.getMonth() - 5, 1)
            endDate = new Date(now.getFullYear(), now.getMonth() + 1, 0)
            break
        }

        case 'year': {
            // Поточний рік: 1 Січня - 31 Грудня
            startDate = new Date(now.getFullYear(), 0, 1)
            endDate = new Date(now.getFullYear(), 11, 31)
            break
        }

        default:
            return null
    }

    const formatDate = (date) => {
        const year = date.getFullYear()
        const month = String(date.getMonth() + 1).padStart(2, '0')
        const day = String(date.getDate()).padStart(2, '0')
        return `${year}-${month}-${day}`
    }

    return {
        startDate: formatDate(startDate),
        endDate: formatDate(endDate),
    }
}
