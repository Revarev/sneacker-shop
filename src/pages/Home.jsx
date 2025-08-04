import React from 'react';
import Card from "../components/Card/Card.jsx";
import SearchBlock from "../components/TitleBlock/SearchBlock/SearchBlock.jsx";

const Home = ({items, onAddCart, onFavorite, setSearchValue, searchValue}) => {
    return (
        <div className="content p-40">
            <SearchBlock
                placeholder="Поиск..."
                searchValue={searchValue}
                setSearchValue={setSearchValue}
            />
            <div className='d-flex flex-wrap'>
                {items.
                filter((item) =>item.name.toLowerCase().includes(searchValue.toLowerCase()))
                    .map((item) =>(
                        <Card
                            key={item.id}
                            title={item.name}
                            price={item.price}
                            imageUrl={item.imageurl}
                            onPlus={(obj)=> onAddCart(item)}
                            onFavorite={onFavorite}
                        />
                    ))}
            </div>
        </div>
    );
};

export default Home;