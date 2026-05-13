namespace parcoursLoupGarou{
    //%block
    export function initParcours(){
        Parcours.setName("Loup")
        Parcours.setRadioAction(0,function (id, m){
            serial.writeLine("etape 0")
            Parcours.nextState(id,1)
        })
    }
    
}