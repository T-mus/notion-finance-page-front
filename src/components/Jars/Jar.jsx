import { PiTipJarFill } from 'react-icons/pi'

const Jar = ({ jar }) => {
    const { title, balance, goal } = jar

    const progress =
        goal && goal > 0 ? Math.min((balance / goal) * 100, 100) : 0

    const hasGoal = goal !== null && goal !== undefined
    const isCompleted = hasGoal && balance >= goal
    const isInProgress = hasGoal && balance < goal

    const iconClass = !hasGoal
        ? 'default'
        : isCompleted
        ? 'completed'
        : 'active'

    return (
        <div
            className={`jar ${isCompleted ? 'jar--completed' : ''} ${
                isInProgress ? 'jar--active' : ''
            }`}
        >
            <div className={`jar__icon ${iconClass}`}>
                <PiTipJarFill />
            </div>

            <div className="jar__content">
                <div className="jar__title">{title}</div>

                {hasGoal ? (
                    <>
                        <div className="jar__amount">
                            {balance.toLocaleString()} / {goal.toLocaleString()}
                        </div>

                        <div className="jar__progress">
                            <div
                                className={`jar__progress-bar ${
                                    isCompleted ? 'completed' : 'active'
                                }`}
                                style={{ width: `${progress}%` }}
                            />
                        </div>
                    </>
                ) : (
                    <div className="jar__amount">
                        {balance.toLocaleString()}
                    </div>
                )}
            </div>
        </div>
    )
}

export default Jar
