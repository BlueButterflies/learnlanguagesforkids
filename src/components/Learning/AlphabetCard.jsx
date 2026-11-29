
const AlphabetCard = ({ item, color }) => {
    return (
        <article
            className="learning-item-card learning-alphabet-card"
            style={{ backgroundColor: color }}
        >
            <span className="learning-uppercase">
                {item.letter}
            </span>

            <span className="learning-lowercase">
                {item.lowercase}
            </span>
        </article>
    );
};

export default AlphabetCard;
