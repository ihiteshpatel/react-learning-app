import Counter from './Counter';
import Greeting from './Greeting';
import { useState } from 'react';

function Home({ heading, description }) {

    return (
        <div className="home">
            <div className='container'>
                <h2>{heading}</h2>
                <p>{description}</p>

                <div className='home-components'>
                    <Counter />
                    <Greeting />
                </div>
            </div>
        </div>
    );
}

export default Home;