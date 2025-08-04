import './App.scss'
import Header from "./components/Header.jsx";
import Drawer from "./components/Drawer/Drawer.jsx";
import {useEffect, useState} from "react";
import supabase from "./supabase-client.js";
import {Route, Routes} from "react-router-dom";
import Home from "./pages/Home.jsx";
import Favorite from "./pages/Favorite.jsx";




function App() {


  const [items, setItems] = useState([]);
  const [cartItems, setCartItems] = useState([]);
  const [cartOpened, setCartOpened] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [favorites, setFavorites] = useState([])




  //товары
  const fetchItems = async () => {
    const {data, error} = await supabase.from("items").select("*")
    if (error) console.error("error", error.message)
    else  setItems(data)
  }
  //корзина
  const fetchCart = async () => {
    const {data, error} = await supabase.from("cart").select("*")
    if (error) {
      console.log("error", error)
    } else {
      setCartItems(data)
    }
  }
  // избранное
  const fetchFavorite = async () => {
    const {data, error} = await supabase.from("favorite").select("*")
    if (error) {
      console.log("error", error)
    } else {
      setFavorites(data)
    }
  }

  useEffect(() => {
    fetchItems();
    fetchCart();
    fetchFavorite();
  }, []);

  const onAddCart = async (item) =>{
    const existingItem = cartItems.find(cartItem => cartItem.id === item.id);

    if(existingItem){
      const newQuantity = existingItem.quantity + 1
      const {error} = await supabase.from("cart").update({quantity: newQuantity}).eq("id", existingItem.id)

      if (error) console.error("error", error.message)
      else {
        setCartItems(prev => prev.map(cartItem => cartItem.id === item.id ? {...cartItem, quantity: newQuantity} : cartItem))
      }
    } else {
      const {data, error} = await supabase.from("cart").insert({
        item_id: item.id,
        name: item.name,
        price: item.price,
        imageurl: item.imageurl,
        quantity: 1,
      })
          .select()
      if (error) console.error("error", error.message)
      else {setCartItems(prev =>[...prev, data[0]])}
    }
  }

  const onRemoveCart = async (id) =>{
    const item = cartItems.find(cartItem => cartItem.id === id);
    const {error} = await supabase.from("cart").delete().eq("id", item.id)
    if (error) console.error("error", error.message)
    else {
      setCartItems(prev => prev.filter(cartItem => cartItem.id !== id))
    }
  }
  const onFavorite = async (item) =>{

    const isFavorite = favorites.some(fav => fav.item_id === item.id);

    if(isFavorite){
      const favoriteItem = favorites.find(item => item.id === item.id);
      const {error} = await supabase.from("favorite").delete().eq("id", favoriteItem.id)

      if(error) console.error("error", error.message)
      else {
        setFavorites(prev => prev.filter(fav => fav.id !== favoriteItem.id))
      }
    } else {
      const {data, error} = await supabase.from("favorite").insert({
        item_id: item.id,
        name: item.name,
        price: item.price,
        imageurl: item.imageurl,
      }).select()

      if (error) console.error("error", error.message)
      else setFavorites(prev => [...prev, data[0]])
    }
  }


  return (

        <div className='wrapper clear'>

            {cartOpened && <Drawer items={cartItems} onRemove={onRemoveCart} onCloseCart={() => setCartOpened(false)}/> }

          <Header onClickCart={() => setCartOpened(true)} />

          <Routes>
            <Route path="/" element={<Home
            items={items}
            searchValue={searchValue}
            setSearchValue={setSearchValue}
            onFavorite={onFavorite}
            onAddCart={onAddCart}/>} />
            <Route path="favorite" element={<Favorite/>}/>
          </Routes>


        </div>

  )
}

export default App
