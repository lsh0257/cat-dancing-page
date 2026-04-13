import catSvg from '../assets/images/cat.svg'
import styles from './DancingCat.module.css'

function DancingCat({ isPlaying, speed }) {
  const animationStyle = {
    animationPlayState: isPlaying ? 'running' : 'paused',
    animationDuration: `${1.2 / speed}s`,
  }

  return (
    <div className={styles.stage}>
      <div className={styles.catWrapper} style={animationStyle}>
        <img
          src={catSvg}
          alt="춤추는 고양이"
          className={styles.cat}
          draggable={false}
        />
      </div>
      <div className={styles.shadow} style={{
        animationPlayState: isPlaying ? 'running' : 'paused',
        animationDuration: `${1.2 / speed}s`,
      }} />
    </div>
  )
}

export default DancingCat
