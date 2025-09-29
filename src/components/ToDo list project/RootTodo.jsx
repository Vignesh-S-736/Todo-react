import AddItem from "./AddItem";
import { Footer } from "./Footer";
import Header from "./Header"
import SearchItem from "./SearchItem";
import { Todo } from "./Todo";
import React, { useEffect, useState } from 'react'
import './TodoStyle.css'
import apiRequest from "./ApiRequest.js";



function RootTodo() {
  const [items, setItems] = useState([]);
  const [newItem, setNewItem] = useState('');
  const [search, setSearch] = useState('');
  const API_URL = "http://localhost:3800/items"
  const [FetchError, setFetchError] = useState(null)
  const [isLoading, setisLoading] = useState(true)


  useEffect(() => {
    const fetchItems = async () => {
      try {
        const reponse = await fetch(API_URL);
        if (!reponse.ok) throw Error("Data not found")
        const listItems = await reponse.json();
        console.log(listItems)
        setItems(listItems)
        setFetchError(null)
      } catch (err) {
        setFetchError(err.message)
      } finally {
        setisLoading(false)
      }
    }
    setTimeout(() => {
      (async () => await fetchItems())()
    }, 0)
  }, [])



  const addItem = async (item) => {
    const id = items.length 
  ? parseInt(items[items.length - 1].id, 10) + 1 
  : 1;
    const addNewItem = { id: id.toString(), status: false, task: item };
    const listItem = [...items, addNewItem]
    setItems(listItem)

    const PostOption = {
      method: "POST",
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(addNewItem)
    }
    const result = await apiRequest(API_URL, PostOption)
    if (result) setFetchError(result)
      /*
    METHOD : A method is an HTTP verb that tells the server what action you want to perform on a resource. 

    HEADERS : Headers are extra information sent with HTTP requests or responses.

    They tell the server or client how to handle the data.

    Examples of headers:

    Content-Type – Defines the data format (e.g., application/json).

    BODY : The body is the main data you send to the server (mostly in POST, PUT, PATCH requests).
    */

  }


  const handleStatus = async (id) => {
    const listItem = items.map((item) =>
      item.id === id ? { ...item, status: !item.status } : item)
    setItems(listItem)
    

    const myItem = listItem.filter((item) => item.id === id)
    const updateOption = {
      method: "PATCH",
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({status:myItem[0].status})
    }

    const reqURL = `${API_URL}/${id}`
    const result = await apiRequest(reqURL,updateOption)
    if(result) setFetchError(result)
  }


  const handleDelete = async (id) => {
    const listItem = items.filter(item => item.id !== id);
    setItems(listItem)
    

    const deleteOption = {
      method : 'DELETE'
    }
    const reqURL = `${API_URL}/${id}`
    const result = await apiRequest(reqURL,deleteOption)
    if(result) setFetchError(result)
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newItem) return;
    addItem(newItem);
    setNewItem('');
  }
  console.log(items)
  return (
    <div className='App'>
      <Header title='TO DO LIST' />
      <AddItem newItem={newItem} setNewItem={setNewItem} handleSubmit={handleSubmit} />
      <SearchItem search={search} setSearch={setSearch} />
      <main>
        {isLoading && <p>Data Loading....</p>}
        {FetchError && <p>{`Error: ${FetchError}`}</p>}
        {!isLoading && !FetchError && <Todo
          items={items.filter((item) =>
            (item.task ? item.task.toLowerCase() : "")
              .includes(search.toLowerCase())
          )}
          handleStatus={handleStatus}
          handleDelete={handleDelete}
        />
        }</main>
      <Footer length={items.length} />
    </div>
  )
}

export default RootTodo;
