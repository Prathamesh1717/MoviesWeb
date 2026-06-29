import styled from 'styled-components';
import './Netflix.css';
import styles from './Netflix.module.css'

const NetflixSeries = ({curElem}) => {
const { name, rating, description, cast, genre, img_url, watch_url } = curElem;

// const btn_style ={
//   padding:"1.2rem 2.4rem" ,
//   border:"none",
//   fontSize:"1.6rem",
//   backgroundColor:`${rating > 8.5 ? "#7dcea0" : "#f7dc6f"}`,
//   color:"var(--btn-color)",
//   fontWeight:"bold",
//   cursor:"pointer",
// }

const Button = styled.button({
  padding:"1.2rem 2.4rem" ,
  border:"none",
  fontSize:"1.6rem",
  backgroundColor:`${rating > 8.5 ? "#7dcea0" : "#f7dc6f"}`,
  color:"var(--btn-color)",
  fontWeight:"bold",
  cursor:"pointer",
});

const ratingClass = rating > 8.5 ? styles.super_hit : styles.average;



       return(
        <li key={curElem.id} className={styles.card}>
          <div>
            <img
              src={img_url}
              alt={name}
              width="40%"
            />
          </div>
                  <div className={styles.card_content}>
          <h2>Name: {name}</h2>
          <h3>Rating:<span className={`rating ${ratingClass}`}> {rating}</span></h3>
          <p>Description: {description}</p>
          <p>Cast:{cast}</p>
          <p>Genre: {genre}</p>

          <a
            href={watch_url}
            target="_blank"
            rel="noopener noreferrer"
          >
            {/* <button style={btn_style}>Watch Now</button> */}
            <Button>Watch Now</Button>
          </a>
           </div>
        </li>
       
        );
};

export default NetflixSeries;