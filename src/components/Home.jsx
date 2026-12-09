function Home({ heading, description }) {

    return (
        <div className="home">
            <div className='container'>
                <h2>{heading}</h2>
                <p>{description}</p>
            </div>
        </div>
    );
}

export default Home;