import Counter from './Counter';
import Greeting from './Greeting';
import UserStatus from './UserStatus';
import UserList from './UserList';

function Home({ heading, description }) {

    return (
        <div className="home">
            <div className='container'>
                <h2>{heading}</h2>
                <p>{description}</p>
                <UserStatus />
                <div className='home-components'>
                    <Counter />
                    <Greeting />
                </div>
                <UserList />
            </div>
        </div>
    );
}

export default Home;