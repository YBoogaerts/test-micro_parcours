input.onButtonPressed(Button.A, function () {
    courseParticipant.inscription_au_parcours(528362719, "Loup", "toto")
})
radio.onReceivedString(function (receivedString) {
    if (Parcours.getName() == "Loup") {
        serial.writeLine("matrice: " + receivedString)
        Parcours.onReceiveString(receivedString)
    } else {
        courseParticipant.onReceiveString(receivedString)
    }
})
input.onButtonPressed(Button.B, function () {
    Parcours.printUser()
})
courseParticipant.setReceiver(function (reponse) {
    serial.writeLine("participant: " + reponse)
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    radio.sendNumber(0)
    parcoursLoupGarou.initParcours()
})
radio.setTransmitSerialNumber(true)
