import { useState } from "react"
import { photo1, photo2, photo3, } from "../utils"
import "./me.css"
import { useTranslation } from "react-i18next"

const Me = () => {
  const [showPhotos, setShowPhotos] = useState(false)
  const { t } = useTranslation();
  return (
    <div id="me" className="me container">
      <div className="me__box1">
        <h3 className="me__title">{t("me__title")}</h3>
      </div>

      <div className="me__box2">
        <p className="me__desc" dangerouslySetInnerHTML={{__html: t("me__desc")}}></p>
        <div className="me__box4">
        <img className="me__img" src={photo3} alt="" />
        <button onClick={() => setShowPhotos(true)} className="me__btn">
          &gt;
        </button>
        </div>
      </div>

      {showPhotos && (
        <div className="me__gallery">
          <button
            className="me__close"
            onClick={() => setShowPhotos(false)}
          >
            ✖
          </button>
          <div className="me__photos">
            <img src={photo1} alt="me1" />
            <img src={photo2} alt="me2" />
            <img src={photo3} alt="me3" />
          </div>
        </div>
      )}
    </div>
  )
}

export default Me
