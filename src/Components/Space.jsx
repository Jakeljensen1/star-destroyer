import { useState, useEffect, } from 'react';
import Star from './Star';
import styles from './Space.module.css';

const Space = () => {

  const STAR_SIZE = 30;

  const [star, setStar] = useState([]);

  useEffect(() => {
    const intervalId = setInterval(() => {
      const newStar = {
        id: `${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        x: Math.random() * (window.innerWidth - STAR_SIZE),
        y: Math.random() * (window.innerHeight - STAR_SIZE)
      }
      setStar(prev => [...prev, newStar]);
    }, 2500)

    return () => clearInterval(intervalId);
  }, []);

  const destroyStar = (id) => {
    setStar(star.filter(star => star.id !== id)); // filter out clicked on starts from our star array
  }
  return (
    <div className={styles.space}>
      {
        star.map(star => (
          <Star
            key={star.id}
            id={star.id}
            position={{ x: star.x, y: star.y }}
            destroyStar={destroyStar}
          />
        ))
      }
    </div>
  );
}

export default Space;