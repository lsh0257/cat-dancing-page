import styles from './AnimationControls.module.css'

const SPEEDS = [
  { label: '느리게', value: 0.5 },
  { label: '보통', value: 1 },
  { label: '빠르게', value: 2 },
  { label: '광속', value: 3 },
]

function AnimationControls({ isPlaying, speed, onToggle, onSpeedChange }) {
  return (
    <div className={styles.controls}>
      <button
        className={`${styles.toggleBtn} ${isPlaying ? styles.playing : styles.paused}`}
        onClick={onToggle}
        aria-label={isPlaying ? '애니메이션 정지' : '애니메이션 시작'}
      >
        {isPlaying ? '⏸ 정지' : '▶ 시작'}
      </button>

      <div className={styles.speedGroup}>
        <span className={styles.speedLabel}>속도</span>
        <div className={styles.speedButtons}>
          {SPEEDS.map(({ label, value }) => (
            <button
              key={value}
              className={`${styles.speedBtn} ${speed === value ? styles.active : ''}`}
              onClick={() => onSpeedChange(value)}
              aria-pressed={speed === value}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default AnimationControls
