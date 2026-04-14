import styles from './Contato.module.css'

function Contato () {
    return (
        <section className={`page ${styles.contatoPage}`}>
            
            <h2 className={styles.title}>Fale com a gente 💬</h2>

            <p>
                Tem alguma dúvida ou sugestão? Entre em contato com a gente!
            </p>

            <div className={styles.info}>
                <p><strong>Email:</strong> mavisbeauty@gmail.com</p>
                <p><strong>Instagram:</strong> @mavisbeauty</p>
                <p><strong>Telefone:</strong> (19) 99999-9999</p>
            </div>

        </section>
    )
}

export default Contato