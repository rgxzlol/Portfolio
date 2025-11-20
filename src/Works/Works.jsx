import { useTranslation } from 'react-i18next';
import { airpods, gotrip, inet, weather } from '../utils'
import './works.css'

const Works = () => {
    const { t } = useTranslation();
    return (
        <div id='works' className='works container'>
            <div className="works__box1">
                <h3 className="works__title">{t("works__title")}</h3>
            </div>
            <div className="works__box2">
                <div className="works__box3">
                    <a href="https://rgxzlol.github.io/Weather/dist/"><h4 className="works__title">Weather</h4></a>
                    <p className="works__desc" dangerouslySetInnerHTML={{__html: t("works__desc_weather")}}></p>
                </div>
                <div className="works__box4">
                    <img className='works__img' src={weather} alt="" />
                    <a href="https://rgxzlol.github.io/Weather/dist/" className="works__link">{t("works__link")}</a>
                </div>
            </div>
            <div className="works__box2 works__box2--reverse">
                <div className="works__box3">
                    <a href="https://rgxzlol.github.io/boulevard-maket/"><h4 className="works__title">Inet-Shop</h4></a>
                    <p className="works__desc" dangerouslySetInnerHTML={{__html: t("works__desc_boulevard")}}></p>
                </div>
                <div className="works__box4">
                    <img className='works__img' src={inet} alt="" />
                    <a href="https://rgxzlol.github.io/inet-shop/" className="works__link">{t("works__link")}</a>
                </div>
            </div>
            <div className="works__box2">
                <div className="works__box3">
                    <a href="https://rgxzlol.github.io/GoTrip/"><h4 className="works__title">Go Trip</h4></a>
                    <p className="works__desc" dangerouslySetInnerHTML={{__html: t("works__desc_goTrip")}}></p>
                </div>
                <div className="works__box4">
                    <img className='works__img' src={gotrip} alt="" />
                    <a href="https://rgxzlol.github.io/GoTrip/" className="works__link">{t("works__link")}</a>
                </div>
            </div>
        </div>
    )
}

export default Works