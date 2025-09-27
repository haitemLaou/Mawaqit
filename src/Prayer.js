import React from 'react'



export default function Prayer({salah , wait , adan , wakt}) {
  return (
    <div /* style={{backgroundColor :wakt==salah? "rgba(95, 40, 146, 0.7)" : "rgba(240, 248, 255, 0.459)" }} */
    className={wakt==salah? "waktSalah" : "Prayer" }
    >
                <div className="salah">
                    <h1>{salah}</h1>
                </div>
                <div className="time">
                    <h1>{adan}</h1>  
                </div>
                <div className="wait">
                    <h1>{wait}</h1>
                </div>
            </div>
  )
}
