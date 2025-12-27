import { useEffect, useState } from 'react'
import Jar from './Jar'
import './Jars.scss'

// prettier-ignore
const Jars = ({ password }) => {
    const [jars, setJars] = useState([])
    /* const mockJars = [
        {
            id: 'jar-1',
            title: 'Vacation',
            balance: 1200,
            goal: 5000,
            currency: 980,
        },
        {
            id: 'jar-2',
            title: 'New Laptop',
            balance: 7800,
            goal: 10000,
            currency: 980,
        },
        {
            id: 'jar-3',
            title: 'Emergency Fund',
            balance: 15000,
            goal: 15000,
            currency: 980,
        },
        {
            id: 'jar-4',
            title: 'Subscriptions',
            balance: 450,
            goal: null,
            currency: 980,
        },
        {
            id: 'jar-5',
            title: 'Home Renovation',
            balance: 22000,
            goal: 60000,
            currency: 980,
        },
        {
            id: 'jar-6',
            title: 'Coffee Budget ☕',
            balance: 300,
            goal: 500,
            currency: 980,
        },
    ] */

    useEffect(() => {
        const fetchJars = async () => {
            try {
                const res = await fetch(
                    `${import.meta.env.VITE_API_URL}/monobank/jars?password=${password}`,
                )
                const json = await res.json()

                console.log('Jars:', json)
                setJars(Array.isArray(json) ? json : [])
            } catch (e) {
                console.error(e)
            }
        }

        fetchJars()
    }, [])

    if (!jars.length) return <p>No jars found</p>

    return (
        <div className="jars">
            {jars.map((jar) => (
                <Jar key={jar.id} jar={jar} />
            ))}
        </div>
    )
}

export default Jars
