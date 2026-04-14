import styles from './Servicos_Produtos.module.css'
import Batom from '../../assets/IMG/batom.jfif'
import Base from '../../assets/IMG/base.jfif'
import Sombras from '../../assets/IMG/sombra.jfif'
import Mascara from '../../assets/IMG/cilios.webp'


function Servicos_Produtos () {
    return (
        <section className={`page ${styles.produtosPage}`}>
            <h2 className={styles.title}>Nossos Produtos 💄</h2>

            <div className={styles.cards}>

                <div className={styles.card}>
                    <img src={Batom} alt="Batom" />
                    <h3>Batom Matte</h3>
                    <p>Cor intensa e longa duração</p>
                    <span>R$ 29,90</span>
                    <button>Comprar</button>
                </div>

                <div className={styles.card}>
                    <img src={Base} alt="Base Líquida" />
                    <h3>Base Líquida</h3>
                    <p>Cobertura perfeita</p>
                    <span>R$ 49,90</span>
                    <button>Comprar</button>
                </div>

                <div className={styles.card}>
                    <img src={Sombras} alt="Paleta de Sombras" />
                    <h3>Paleta de Sombras</h3>
                    <p>Cores incríveis para todos os looks</p>
                    <span>R$ 69,90</span>
                    <button>Comprar</button>
                </div>

                <div className={styles.card}>
                    <img src={Mascara} alt="Máscara de Cílios" />
                    <h3>Máscara de Cílios</h3>
                    <p>Volume e alongamento</p>
                    <span>R$ 39,90</span>
                    <button>Comprar</button>
                </div>

            </div>
        </section>
    )
}

export default Servicos_Produtos