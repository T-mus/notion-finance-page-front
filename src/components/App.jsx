import '../styles/tailwind.scss'
import '../styles/App.scss'
import Balance from './Balance/Balance'
import Transactions from './Transactions/Transactions'
import Jars from './Jars/Jars'

export default function App() {
    const params = new URLSearchParams(window.location.search)
    const component = params.get('component')
    const password = params.get('password')

    const renderComponent = () => {
        switch (component) {
            case 'balance':
                return <Balance password={password} />
            case 'transactions':
                return <Transactions password={password} />
            case 'jars':
                return <Jars password={password} />
            default:
                return (
                    <div className="p-10 text-white text-center">
                        Помилка: невідомий компонент
                    </div>
                )
        }
    }

    return renderComponent()
}
