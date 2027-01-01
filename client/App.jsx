function App() {
    return (
        <><div className="App">
            <h1>Advent Calendar</h1>
        </div><div className="grid">
                {Array.from({ length: 24 }).map((_, index) => (
                    <div className="cell" key={index}>
                        {index + 1}
                    </div>
                ))}

            </div></>
    );
}