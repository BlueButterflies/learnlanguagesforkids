
const CountingIcon = ({ counting }) => {
    const {
        quantity,
        symbol,
        groupSize = 5
    } = counting ?? {};

    if (
        !Number.isInteger(quantity) ||
        quantity < 1 ||
        quantity > 100 ||
        typeof symbol !== 'string' ||
        !symbol.trim() ||
        !Number.isInteger(groupSize) ||
        groupSize < 1 ||
        groupSize > 10
    ) {
        return null;
    }

    const groups = Array.from(
        { length: Math.ceil(quantity / groupSize) },
        (_, index) =>
            Math.min(groupSize, quantity - index * groupSize)
    );

    const groupColumns =
        groupSize <= 2 ? groupSize :
        groupSize <= 6 ? 3 : 5;

    const layoutClass =
        groupSize <= 2 ? 'is-small-group' :
        groupSize <= 6 ? 'is-medium-group' :
        'is-large-group';

    return (
        <div
            className="learning-counting-icon"
            aria-hidden="true"
        >
            <span className="learning-counting-number">
                {quantity}
            </span>

            <div className="learning-counting-visual">
                {quantity <= 30 ? (
                    <div
                        className={
                            `learning-counting-groups ${layoutClass}`
                        }
                    >
                        {groups.map((size, groupIndex) => (
                            <div
                                className="learning-counting-group"
                                key={groupIndex}
                                style={{
                                    '--counting-columns': groupColumns
                                }}
                            >
                                {Array.from(
                                    { length: size },
                                    (_, index) => (
                                        <span
                                            className="learning-counting-symbol"
                                            key={index}
                                        >
                                            {symbol}
                                        </span>
                                    )
                                )}
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="learning-counting-summary">
                        {quantity} × {symbol}
                    </div>
                )}
            </div>
        </div>
    );
};

export default CountingIcon;
