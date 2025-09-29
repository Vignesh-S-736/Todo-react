import ListItems from "./ListItems";


export const Todo = ({items,handleStatus,handleDelete}) => {
   return (
    <main>
      {items.length ? (
      <ListItems items = {items} handleStatus = {handleStatus} handleDelete = {handleDelete}/>
      ):<p className='Empty'>Your list is empty</p>}
  </main >
)
};
