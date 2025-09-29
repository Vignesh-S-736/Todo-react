const apiRequest = async (url='', optionObject=null, errMsg=null )=>{
    try{
        const repones = await fetch(url,optionObject)
        if(!repones.ok) throw Error("Please reload the page")
    }catch(err){
        errMsg = err.message;
    }finally{
        return errMsg
    }
}
export default apiRequest