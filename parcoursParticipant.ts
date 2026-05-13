namespace courseParticipant{
    let idServer : number = 0;
    let parcours:string="????"
    let inscriptionHandler:(num:number)=>void

    //% block="mon nom"
    export function getName():string{
        return microNet.getName();
    }


    //% block="inscription au parcours $aparcours sous le nom $nom sur le seveur $id"
    export function inscription_au_parcours(id :number, aparcours : string , nom: string) {
        idServer = id
        parcours = aparcours
        multiGroup.setGroup(multiGroup.noGroup())
        multiGroup.setGlobalReceiver(function(m){ 
        if (microNet.recipientPart(m) == getName() && microNet.senderPart(m) === parcours && microNet.bodyPart(m).substr(0, 3) === "GRP") {
                // reponse inscription
                multiGroup.setGroup(parseInt(microNet.bodyPart(m).substr(3)))
            serial.writeLine("inscription à " + parcours + " sous le numéro " + multiGroup.getGroup())
            inscriptionHandler(multiGroup.getGroup())
            }
         })
        microNet.setName(nom)
        radio.sendString(multiGroup.messageToGroup(microNet.buildMessage("INS", parcours)))
    }

    //% block="m'envoyer la réponse $receivedString"
    export function onReceiveString(receivedString: string) {
        if (idServer == radio.receivedPacket(RadioPacketProperty.SerialNumber)) {
            multiGroup.receiveMessage(receivedString)
        }
    }

    //% block="envoyer du texte $receivedString"
    export function sendString(message: string) {
        let m = multiGroup.messageToGroup(message)


serial.writeLine(m)


        radio.sendString(m)
    }

    //%block="lorsque je recois la réponse "
    //% handlerStatement=0
    //% draggableParameters="reporter"
    export function setReceiver(handler: (reponse: string) => void) {
        multiGroup.setGroupReceiver(handler)
    }

    //%block="lorsque je recois l'inscription "
    //% handlerStatement=0
    //% draggableParameters="reporter"
    export function onInscription(handler: (numero: number) => void) {
        inscriptionHandler =handler
    }
}
