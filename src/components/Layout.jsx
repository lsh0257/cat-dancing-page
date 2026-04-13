import styles from './Layout.module.css'

function Layout({ children }) {
  return (
    <div className={styles.layout}>
      <header className={styles.header}>
        <h1 className={styles.title}>🐱 고양이 댄스 파티</h1>
        <p className={styles.subtitle}>클릭해서 고양이와 함께 춤춰요!</p>
      </header>
      <main className={styles.main}>{children}</main>
      <footer className={styles.footer}>
        <p>Made with ❤️ and React</p>
      </footer>
    </div>
  )
}

export default Layout
