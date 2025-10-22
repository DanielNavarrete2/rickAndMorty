interface tagsInterface{
    dato: string;
}

export const data= async()=>{
    try{
        const response= await fetch(`https://rickandmortyapi.com/api/character`);
        const characters = await response.json();
        return characters.results;
    }catch(error){
        console.error(`Error al obtener datos:${error}`);
    }
}
