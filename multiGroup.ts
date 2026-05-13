namespace multiGroup{
    const NO_GROUP: number = "?".charCodeAt(0);   // 63
    const GROUP_BASE: number = "a".charCodeAt(0); // 97
    let group: number = NO_GROUP;
    let groupReceiver: (message: string) => void = (m) => { }
    let globalReceiver: (message: string) => void = (m) => { }

    export function setGlobalReceiver(handler: (message: string) => void) {
        globalReceiver = handler
    }

    export function setGroupReceiver(handler: (message: string) => void) {
        groupReceiver = handler
    }

    export function receiveMessage(radioMessage : string ){
        let id = groupOf(radioMessage)



        serial.writeLine("multi :" +"receiveMessage("+radioMessage+")")


        if(id == NO_GROUP){
            globalReceiver(messagePart(radioMessage))
        } else if(id == group){
            groupReceiver(messagePart(radioMessage))
        }
    }
    /**
     * Permet de définir le numéro du groupe des communications par radio.
     * Le numéro de groupe sera intégré au message par la fonction 
     * "message pour le groupe".
     * il est possible de passer "aucun groupe" pour que les messages ne soient pas destinés à un groupe particulier
     * @param idGroup le numéro du groupe
     */
    //% block="définir le groupe des messages à %idGroup"
    export function setGroup(idGroup: number){ 
       group = idGroup;
    }

    //% block="aucun groupe"
    export function noGroup(): number {
        return NO_GROUP
    }
    //% block="groupe"
    export function getGroup(): number {
        return group
    }
    
    //% block="%message pour le groupe"
    export function messageToGroup(message: string): string {
        return buildMessage(group, message);
    }

    export function buildMessage(id: number, message: string): string {



        serial.writeLine("multi." +"buildMessage(+"+id+", "+message+")")



        return getIdGroup(id) + message;
    }

    export function getIdGroup(idNum: number):string{
        return String.fromCharCode(idNum == NO_GROUP ? NO_GROUP : GROUP_BASE + idNum )
    }

    export function messagePart(recievedString: string): string {
        return recievedString.substr(1)
    }

    export function groupOf(recievedString: string): number {
        let id = recievedString.charCodeAt(0)
        if (id != NO_GROUP) {
            id += GROUP_BASE
        }
        return id
    }


}
