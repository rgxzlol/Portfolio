import { useTranslation } from 'react-i18next';
import { ts, vite } from '../utils'
import './aboutMe.css'
import { useState } from 'react';

const AboutMe = () => {
    const [Module, setModule] = useState(false)
    const { t } = useTranslation();

    return (
        <div id='aboutme' className='aboutme container slider'>

            <div className={`page ${Module ? "hidden-left" : "visible"}`}>
                <div className="aboutme__box2">
                    <h3 className="aboutme__title">{t("aboutme__title")}</h3>
                </div>
                <div className="aboutme__box1">
                    <div className="aboutme__box3">
                        <p className="aboutme__desc" dangerouslySetInnerHTML={{ __html: t("aboutme__desc") }}></p>
                    </div>
                    <div className="aboutme__box9">
                    <img className='aboutme__img' src={vite} alt="" />
                    <button onClick={() => setModule(true)} className="aboutme__btn">&gt;</button>
                    </div>
                </div>
            </div>

            <div className={`page ${Module ? "visible" : "hidden-right"}`}>
                <div className="aboutme__box5">
                    <h3 className="aboutme__title">{t("aboutme__title")}</h3>
                </div>
                <div className="aboutme__box6">
                    <div className="aboutme__box7">
                        <p className="aboutme__desc" dangerouslySetInnerHTML={{ __html: t("aboutme__desc2") }}></p>
                    </div>
                    <div className="aboutme__box9">
                    <img className='aboutme__img' src={ts} alt="" />
                    <button onClick={() => setModule(false)} className="aboutme__btn">&lt;</button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default AboutMe
