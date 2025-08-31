import React, {useEffect,useRef,useState} from 'react'
import './TitleCards.css'
import cards_data from '../../assets/cards/Cards_data'



const TitleCards = ({title,category}) => {
  const [apiData, setApiData]=useState([]);
  
  const cardsRef = useRef();

  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI1ZjBiZjBhYjM4OWY4ZmFjY2QxYTFmYjM1OTU5YmJhMCIsIm5iZiI6MTc1MzQ3NDkxNS43ODMsInN1YiI6IjY4ODNlNzYzMjIzMDBhNTBhNzcyZTI5OSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.K5dS3OQw0vgjyJS258TXTR-jwY1RXPj5BTgfJScspYw'
    }
  };
  
  

const handleWheel = (event)=>{
  event.preventDefault();
  cardsRef.current.scrollLeft += event.deltaY;

}

useEffect(() => {

  fetch('https://api.themoviedb.org/3/movie/now_playing?language=en-US&page=1', options)
    .then(res => res.json())
    .then(res => setApiData(res.results))
    .catch(err => console.error(err));

  cardsRef.current.addEventListener('wheel',handleWheel);
},[])
  return (
    <div className="titlecards">
      <h2>{title? title:"Popular on Netflix"}</h2>
      <div className="card-list" ref = {cardsRef}>
        {apiData.map((card, index)=>{
            return < div className="card" key={index}>  
              <img src={'https://image.tmdb.org/t/p/w500' + card.backdrop_path} alt="" />
              <p>{card.original_title}</p>
            </div>
        })}
      </div>
    </div>
  )
}

export default TitleCards
