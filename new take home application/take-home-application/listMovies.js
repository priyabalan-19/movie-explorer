const MOVIES_API='/api/movies';
async function listMovies() {
    const res=await fetch(MOVIES_API)
    const data=await res.json();
    const movies=data.data||data;
    const container=document.getElementById('movies');
    container .innerHTML='';
    movies.forEach(movie =>{
        const.card= document.createElement('div');
        card.className='movie-card';
        card.innerHTML=``
    })

    
}