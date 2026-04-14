import styles from './Home.module.css'
import maquiagem from '../../assets/IMG/maquiagem home5.jpg'

function Home() {
    return(
        <section className={styles.homePage}>
            
            {/* IMAGEM */}
            <div className={styles.banner}>
                <img src={maquiagem} alt="Maquiagem" />
            </div>

            {/* TEXTO */}
            <div className={styles.text}>
                <h1>MAVI’S BEAUTY 💄</h1>
                <p>Conte com nossos produtos para refazer o pacto com a sua beleza e redescobrir o poder que existe em cada detalhe do seu estilo. Aqui, cada item foi pensado para valorizar sua autenticidade e realçar o que você tem de mais único. Explore nossa seleção completa de maquiagens para boca, olhos, rosto e cílios, com opções que vão do básico indispensável às tendências mais desejadas do momento.

Seja para um look leve do dia a day ou uma produção marcante para ocasiões especiais, temos tudo o que você precisa para se expressar com confiança. Renove seu necessário com produtos de alta qualidade, desenvolvidos para oferecer durabilidade, conforto e acabamento impecável. Permita-se experimentar, ousar e se reinventar todos os dias com a sua beleza em destaque. 💄✨</p>
            </div>

        </section>
    )
}

export default Home
