//% block="Protocole Micro Net"
namespace microNet{

    //% block="envoyer $message à tout le monde "
    export function sendAll(message: string) {
        send(message, NO_BODY)
    }

    //% block="message  $message à $recepteur "
    export function buildMessage(message: string, recepteur: string) :string{
       return idNet + toIdNet(recepteur) + message
    }

    //% block="envoyer  $message à $recepteur "
    export function send(message: string, recepteur: string) {
        if (recepteur.length === 4) {
            netSender(idNet + recepteur + message)
        }
    }

    //% handlerStatement=0
    //% draggableParameters="reporter"
    //% block="lorsque je reçois un $message pour tout le monde de $emetteur"
    export function onReceivedGlobalMessage(handler: (emetteur: string, message: string) => void) {
        globalMessage = handler;
    }

    //% handlerStatement=0
    //% draggableParameters="reporter"
    //% block="lorsque je reçois un $message personnel de $emetteur"
    export function onReceivedPersonnalMessage(handler: (emetteur: string, message: string) => void) {
        personnalMessage = handler;
    }

    //% handlerStatement=0
    //% draggableParameters="reporter"
    //% block="définir espion quand un $message de $emetteur pour $destinataire"
    export function onMessage(handler: (emetteur: string, destinataire: string, message: string) => void) {
        spyMessage = handler;
    }

    //% block="supprimer l'espion "
    export function deleteSpy() {
        spyMessage = null;
    }
    //% block="definir $name comme nom réseau "
    export function setName(name: string) {
        idNet = toIdNet(name);
    }

    function toIdNet(name: string):string{
        return (name + "____").substr(0, 4);
    }

    //% block="nom réseau"
    export function getName(): string {
        return idNet;
    }

    //% block="inconnu"
    export function getnoBody(): string {
        return NO_BODY;
    }

    export function senderPart(microNetMessage: string) {
        return microNetMessage.substr(0, 4);
    }

    export function recipientPart(microNetMessage: string) {
        return microNetMessage.substr(4, 4);
    }

    export function bodyPart(microNetMessage: string) {
        return microNetMessage.substr(8);
    }

    //% block="déclencher micronet reçoit: $microNetMessage"
    export function receivedMicroNetMessage(microNetMessage: string){
        // id du récepteur
        let senderId = senderPart(microNetMessage);
        let recipientId = recipientPart(microNetMessage);
        let body = bodyPart(microNetMessage);
        if(spyMessage){
            spyMessage(senderId, recipientId, body)
        }
        if (recipientId === idNet) {
            personnalMessage(senderId, body)
        } else if (recipientId === NO_BODY) {
            globalMessage(senderId, body)
        }
    }

    enum netSupport {radio, multigroup}

    export function setNetSupport(support: netSupport){
        if(support == netSupport.radio){
            netSender = radio.sendString
            radio.onReceivedString(receivedMicroNetMessage)
        } else if( support == netSupport.multigroup){
            netSender = (message:string)=> radio.sendString( multiGroup.messageToGroup(message))
            radio.onReceivedString(multiGroup.receiveMessage)
            multiGroup.setGlobalReceiver(receivedMicroNetMessage)
            multiGroup.setGroupReceiver(receivedMicroNetMessage)
        }
    }
    
    const NO_BODY="????";
    type microNetMessage = (sender: string, message: string) => void;
    type spyMicronetMessage = (sender: string, recipient: string, message: string) => void;
     let personnalMessage: microNetMessage = function (s, m) { };
    let globalMessage: microNetMessage = function (s, m) { };
    let spyMessage: spyMicronetMessage = null;
    let netSender: (message: string) => void = radio.sendString
    
    let idNet: string = NO_BODY;
    

    function makeId(id: number){
        let idTemp = String.fromCharCode(id & 255);
        idTemp += String.fromCharCode((id >>> 8) & 255);
        idTemp += String.fromCharCode((id >>> 16) & 255);
        idTemp += String.fromCharCode((id >>> 24) & 255);
        return idNet;
    }
}
