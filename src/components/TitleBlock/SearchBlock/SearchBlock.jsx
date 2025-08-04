import style from './SearchBlock.module.scss';

const SearchBlock = ({placeholder, searchValue, setSearchValue}) => {

    const onChangSearchInput = (e) => {
        setSearchValue(e.target.value);

    }
    const clearSearch = () => {
        setSearchValue('');
    }


    return (
        <div className='d-flex justify-between align-center mb-40 ' >
            <h1 className="d-flex flex-wrap">{searchValue ? `Поиск по запросу "${searchValue}"`:'Все кроссовки'}</h1>
            <div className={style.searchBlock}>
                <img src="/img/search.svg" alt="Search"/>
                <input value={searchValue} onChange={ onChangSearchInput} placeholder={placeholder} type="text"/>
                {searchValue && <img className='clearBtn cu-p' onClick={clearSearch } src="/img/btn-remove.svg" alt="Close"/>}
            </div>
        </div>
    );
};

export default SearchBlock;