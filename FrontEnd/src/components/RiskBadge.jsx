function RiskBadge({ level }) {
    return (
        <span className={`risk ${level}`}>
            {level.toUpperCase()}
        </span>
    );
}

export default RiskBadge;