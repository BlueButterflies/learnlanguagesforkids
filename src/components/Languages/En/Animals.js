const Animals = () => {
    return (
        <div className="container">
            <h1 className="text-center mb-4">Animals</h1>
            <div className="row">
                <div className="col-md-6 offset-md-3">
                    <p className="text-center">Here you can find a list of animals in English.</p>
                </div>
            </div>
            <div className="row">
                <div className="col-md-12">
                    <ul className="list-group">
                        <li className="list-group-item">Dog</li>
                        <li className="list-group-item">Cat</li>
                        <li className="list-group-item">Elephant</li>
                        <li className="list-group-item">Lion</li>
                        <li className="list-group-item">Tiger</li>
                        <li className="list-group-item">Bear</li>
                        <li className="list-group-item">Giraffe</li>
                        <li className="list-group-item">Zebra</li>
                        <li className="list-group-item">Monkey</li>
                        <li className="list-group-item">Kangaroo</li>
                    </ul>
                </div>
            </div>
        </div>
    );
}

export default Animals;