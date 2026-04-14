import styles from './footer.module.css'

function Footer() {
    return (
    <div className={styles.footer}>
      <ul>
      <li>Politica de Privacidade</li>
      <li>Termos de Uso</li>
      <li>Cookies</li>
      <li>Suporte</li>
      </ul>
        <h5>© 2025 Minha Página Exemplo. Todos os direitos reservados.</h5>
    </div>
    )
}

export default Footer