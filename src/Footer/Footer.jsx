import { inta, tgLight } from '../utils'
import './footer.css'

const Footer = () => {
  return (
    <div className='footer '>
        <nav className="footer__nav">
            <div className="container">
            <a href="tel:+998505454523" className="phone">+998 50 54 54 523</a>
            <a href="sms:+998505454523" className="sms">SMS</a>
            <a href="https://t.me/rgxzlol" className="tg"><img className='footer__img footer__img--tg' src={tgLight} alt="" /></a>
            <a href="https://instagram.com/rgxzlol" className="tg"><img className='footer__img footer__img--insta' src={inta} alt="" /></a>
            </div> 
        </nav>
    </div>
  )
}

export default Footer